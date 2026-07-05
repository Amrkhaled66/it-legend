"use client";
import Week from "./Week";

import type { WeekData } from "./Week";

type WeeksProps = {
  weeks: WeekData[];
};

const Weeks = ({ weeks }: WeeksProps) => {
  return (
    <section id="curriculum" className="space-y-4 sm:space-y-8">
      {weeks.map((week, index) => (
        <Week key={week.id} week={week} defaultOpen={true} />
      ))}
    </section>
  );
};

export default Weeks;
