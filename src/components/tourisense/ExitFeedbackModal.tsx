'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star } from 'lucide-react';

interface ExitFeedbackProps {
selectedPOI: boolean;
mapInteracted: boolean;
}

export function ExitFeedbackModal({ selectedPOI, mapInteracted }: ExitFeedbackProps) {

const [showModal, setShowModal] = useState(false);
const [timeSpent, setTimeSpent] = useState(false);
const [hasShown, setHasShown] = useState(false);

const [rating, setRating] = useState(0);
const [comment, setComment] = useState('');
const [submitted, setSubmitted] = useState(false);

/* ---------- Track 20s ---------- */

useEffect(() => {
const timer = setTimeout(() => setTimeSpent(true), 20000);
return () => clearTimeout(timer);
}, []);

/* ---------- Detect Leave ---------- */

useEffect(() => {


const handleMouseLeave = (e: MouseEvent) => {

  if (
    e.clientY <= 0 &&
    timeSpent &&
    selectedPOI &&
    mapInteracted &&
    !hasShown
  ) {
    setShowModal(true);
    setHasShown(true);
  }

};

document.addEventListener('mouseout', handleMouseLeave);

return () => {
  document.removeEventListener('mouseout', handleMouseLeave);
};


}, [timeSpent, selectedPOI, mapInteracted, hasShown]);

/* ---------- Submit ---------- */

const submitFeedback = async () => {


if (rating === 0) return;

await fetch('/api/feedback', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    rating,
    comment,
    time: new Date().toISOString()
  })
});

setSubmitted(true);

setTimeout(() => {
  setShowModal(false);
}, 1500);


};

return (


<AnimatePresence>

  {showModal && (

    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4"
    >

      <motion.div
        initial={{ scale: 0.9 }}
        animate={{ scale: 1 }}
        exit={{ scale: 0.9 }}
        className="bg-white dark:bg-card rounded-2xl p-6 max-w-md w-full shadow-xl border border-green-200 dark:border-green-800"
      >

        {!submitted ? (

          <>
            <h3 className="text-lg font-semibold mb-3">
              Before you leave 👋
            </h3>

            <p className="text-sm text-muted-foreground mb-4">
              How useful were the AI crowd predictions?
            </p>

            {/* STAR RATING */}

            <div className="flex justify-center gap-2 mb-4">

              {[1,2,3,4,5].map((star) => (

                <Star
                  key={star}
                  className={`cursor-pointer transition ${
                    rating >= star
                      ? "text-yellow-400 fill-yellow-400"
                      : "text-gray-300"
                  }`}
                  onClick={() => setRating(star)}
                />

              ))}

            </div>

            {/* COMMENT */}

            <textarea
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Optional comment..."
              className="w-full border rounded-md p-2 text-sm mb-4"
            />

            <button
              onClick={submitFeedback}
              disabled={rating === 0}
              className="w-full bg-green-600 text-white rounded-md py-2 hover:bg-green-700 disabled:opacity-50"
            >
              Submit Feedback
            </button>

            <p className="text-xs text-muted-foreground mt-3 text-center">
              Anonymous feedback used for research purposes.
            </p>

          </>

        ) : (

          <div className="text-center py-6">

            <h3 className="text-lg font-semibold mb-2">
              Thank you! ⭐
            </h3>

            <p className="text-sm text-muted-foreground">
              Your feedback helps improve this AI tourism system.
            </p>

          </div>

        )}

      </motion.div>

    </motion.div>

  )}

</AnimatePresence>


);

}
