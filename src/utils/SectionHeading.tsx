import React from "react";

interface SectionHeadingProps {
  subTitle?: string;
  title: string;
  description?: string;
  className?: string;
}

const SectionHeading = ({
  subTitle,
  title,
  description,
  className = "",
}: SectionHeadingProps) => {
  return (
    <div className={`text-center ${className} site_container`}>
      {/* Decorative divider */}
      <div className="mb-5 flex items-center justify-center gap-2">
        <span className="h-px w-12 bg-[#C58A35]" />
        <span className="h-2 w-2 rotate-45 border border-[#C58A35]" />
        <span className="h-px w-12 bg-[#C58A35]" />
      </div>

      <p className="text-[#855211] font-semibold text-xs uppercase tracking-[0.2em] py-4">{subTitle}</p>

      <h2 className="font-[Georgia,serif] text-5xl text-[#2A1A14] md:text-7xl lg:text-8xl">
        {title}
      </h2>

      {description && (
        <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-gray-500">
          {description}
        </p>
      )}
    </div>
  );
};

export default SectionHeading;
