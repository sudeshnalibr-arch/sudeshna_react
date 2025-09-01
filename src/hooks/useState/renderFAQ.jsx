
import React, {useState} from 'react'

export default function RenderFAQ() {

    const faqs = [
        {question:"What is HTML ?", answer:"HTML (HyperText Markup Language) is the standard markup language used to structure web pages."},
        {question:"What is CSS ?", answer:"CSS, which stands for Cascading Style Sheets is a language in web development that enhances the presentation of HTML elements."},
        {question:"What is JavaScript ?", answer:"JavaScript is a powerful and flexible programming language for the web that is widely used to make websites interactive and dynamic."},
        {question:"What is React ?", answer:"React is the library for web and native user interfaces. Build user interfaces out of individual pieces called components written in JavaScript."},
    ];

    const [openIndex, setOpenIndex] = useState(null);
    const accordionFAQ = (index) => {
        setOpenIndex(openIndex === index ? null : index);
    };

  return (

    <>
    
    <div style={{ width: "450px", margin: "30px auto", fontFamily: "Arial" }}>
    {/* Title of the whole accordion */}
    <h2>FAQ (Accordion)</h2>  

    {/* Loop over FAQs */}
    {faqs.map((faq, index) => {
      const isOpen = openIndex === index;  // ✅ define here inside map callback

      return (
        <div
          key={index}
          style={{
            border: "1px solid #ccc",
            marginBottom: "10px",
            borderRadius: "4px",
            overflow: "hidden",
            color:"#000"
          }}
        >
          {/* Question Row */}
          <div
            onClick={() => accordionFAQ(index)}
            style={{
              padding: "10px",
              cursor: "pointer",
              background: "#f7e3e3ff",
              fontWeight: "bold",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              transitionDelay:"1s",
              transitionDuration:"1s",
              transitionTimingFunction:"ease-in-out"
              
            }}
          >
            <span>{faq.question}</span>
            <span style={{ fontSize: "20px" }}>{isOpen ? "➖" : "➕"}</span>
          </div>

          {/* Answer */}
          {isOpen && (
            <div style={{ padding: "10px", background: "#fff",transitionDuration:"1s",transitionTimingFunction:"ease-in-out" }}>
              {faq.answer}
            </div>
          )}
        </div>
        );
        })}
    </div>
    </>
    
  );
}
