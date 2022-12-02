import { useState } from "react";

export const AffiliateCard = ({ question }) => {
  const [faq, setFaq] = useState(false);
  const { ans } = question;
  return (
    <div>
      <div
        className="affiliate-main__card-heading"
        onClick={() => setFaq((wasOpen) => !wasOpen)}
      >
        {question.ques}
        {faq ? <span>-</span> : <span>+</span>}
      </div>
      {faq
        ? ans.map((ans, index) => (
            <div key={index} className="affiliate-main__card-text">
              {ans.paragraph}
            </div>
          ))
        : ""}
    </div>
  );
};
