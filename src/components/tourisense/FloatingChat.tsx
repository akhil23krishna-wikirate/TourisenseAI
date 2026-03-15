'use client';

import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

interface FloatingChatProps {
  onClick: () => void;
}

export function FloatingChat({ onClick }: FloatingChatProps) {
  return (
    <motion.div
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ delay: 0.4 }}
      className="fixed bottom-4 right-4 z-40"
    >
      <Button
        onClick={onClick}
        className="h-14 w-14 rounded-full shadow-lg bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700"
      >
        <MessageCircle className="h-6 w-6 text-white" />
      </Button>
    </motion.div>
  );
}