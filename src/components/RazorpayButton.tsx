import React, { useEffect, useRef } from 'react';

interface RazorpayButtonProps {
  buttonId?: string;
  className?: string;
}

export const RazorpayButton: React.FC<RazorpayButtonProps> = ({
  buttonId = "pl_TIr0RAv7M5fWzs",
  className = ""
}) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Clear existing contents to prevent duplicate buttons
    container.innerHTML = "";

    const form = document.createElement("form");
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/payment-button.js";
    script.setAttribute("data-payment_button_id", buttonId);
    script.async = true;

    form.appendChild(script);
    container.appendChild(form);

    return () => {
      if (container) {
        container.innerHTML = "";
      }
    };
  }, [buttonId]);

  return (
    <div className={`razorpay-embed-container ${className}`}>
      <div ref={containerRef} className="flex justify-center items-center min-h-[50px]" />
    </div>
  );
};
