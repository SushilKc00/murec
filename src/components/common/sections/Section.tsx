import React from "react";

interface ISectionProps {
  children: React.ReactNode;
}
const Section = ({ children }: ISectionProps) => {
  return (
    <section className="max-w-[1600px] w-full mx-auto">{children}</section>
  );
};

export default Section;
