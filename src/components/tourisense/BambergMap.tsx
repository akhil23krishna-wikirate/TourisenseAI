import React, { useEffect, useRef } from "react";
import * as d3 from "d3";

const BAMBERG: [number, number] = [10.8958, 49.8988];

const CITIES = [
  { name: "Berlin", lng: 13.405, lat: 52.52 },
  { name: "Hamburg", lng: 10.0, lat: 53.55 },
  { name: "Munich", lng: 11.576, lat: 48.137 },
  { name: "Cologne", lng: 6.96, lat: 50.938 },
  { name: "Frankfurt", lng: 8.682, lat: 50.11 },
  { name: "Stuttgart", lng: 9.182, lat: 48.777 },
  { name: "Dresden", lng: 13.737, lat: 51.05 },
  { name: "Nuremberg", lng: 11.077, lat: 49.452 }
];

const GEO_URL =
  "https://raw.githubusercontent.com/isellsoap/deutschlandGeoJSON/main/2_bundeslaender/4_niedrig.geo.json";

function isBavaria(props: any) {
  const v = Object.values(props).join("|").toLowerCase();
  return v.includes("bayern") || v.includes("bavaria");
}

const BambergMap: React.FC = () => {
  const svgRef = useRef<SVGSVGElement | null>(null);

  useEffect(() => {
    async function draw() {
      const res = await fetch(GEO_URL);
      const geojson = await res.json();

      const width = 520;
      const height = 650;
      const pad = 20;

      const projection = d3
        .geoMercator()
        .fitExtent(
          [
            [pad, pad],
            [width - pad, height - pad]
          ],
          geojson
        );

      const path = d3.geoPath().projection(projection);

      const svg = d3.select(svgRef.current);

      svg.selectAll("*").remove();

      svg.attr("viewBox", `0 0 ${width} ${height}`);

      /* DRAW STATES */

      svg
        .selectAll("path")
        .data(geojson.features)
        .enter()
        .append("path")
        .attr("d", path as any)
        .attr("fill", (d: any) =>
          isBavaria(d.properties) ? "#1b5e20" : "#81c784"
        )
        .attr("stroke", "#ffffff")
        .attr("stroke-width", 0.6);

      /* STATE LABELS */

      geojson.features.forEach((f: any) => {
        const name =
          f.properties.NAME_1 ||
          f.properties.GEN ||
          f.properties.name ||
          "";

        const [cx, cy] = path.centroid(f);

        if (!cx || !cy) return;

        svg
          .append("text")
          .attr("x", cx)
          .attr("y", cy)
          .attr("text-anchor", "middle")
          .attr("font-size", 8)
          .attr("fill", "#1b5e20")
          .text(name);
      });

      /* CITY MARKERS */

      CITIES.forEach((city) => {
        const [x, y] = projection([city.lng, city.lat]) as [number, number];

        svg
          .append("circle")
          .attr("cx", x)
          .attr("cy", y)
          .attr("r", 3)
          .attr("fill", "#2e7d32");

        svg
          .append("text")
          .attr("x", x + 5)
          .attr("y", y - 3)
          .attr("font-size", 9)
          .attr("fill", "#2e7d32")
          .text(city.name);
      });

      /* BAMBERG MARKER */

      const [bx, by] = projection(BAMBERG) as [number, number];

      const g = svg.append("g").attr("transform", `translate(${bx},${by})`);

      g.append("circle")
        .attr("r", 6)
        .attr("fill", "#e53935")
        .attr("stroke", "white")
        .attr("stroke-width", 2);

      g.append("circle")
        .attr("r", 6)
        .attr("fill", "none")
        .attr("stroke", "#e53935")
        .attr("stroke-width", 2)
        .attr("opacity", 0.7)
        .transition()
        .duration(2000)
        .attr("r", 30)
        .attr("opacity", 0)
        .on("end", function repeat(this: any) {
          d3.select(this)
            .attr("r", 6)
            .attr("opacity", 0.7)
            .transition()
            .duration(2000)
            .attr("r", 30)
            .attr("opacity", 0)
            .on("end", repeat);
        });

      g.append("text")
        .attr("x", 10)
        .attr("y", 4)
        .attr("font-size", 12)
        .attr("font-weight", "bold")
        .attr("fill", "#e53935")
        .text("Bamberg");
    }

    draw();
  }, []);

  return (
     <div
      style={{
        width: "100%",
        maxWidth: "920px",
        margin: "0 auto"
      }}
    >
      <svg ref={svgRef}></svg>
    </div>
  );
};

export default BambergMap;