import React, {useState} from 'react';
 import { motion, AnimatePresence } from "framer-motion";


export default function AccordianFAQ() {

     const faqs = [
    { question: "What is React?", answer: "React is a JavaScript library for building UIs." },
    { question: "What is useState?", answer: "useState is a Hook for managing state in functional components." },
    { question: "What is JSX?", answer: "JSX is a syntax extension that looks like HTML but compiles to JavaScript." },
  ];

  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };



  return (

    <>
    <div style={{ width: "400px", margin: "30px auto", fontFamily: "Arial" }}>
      <h2>FAQ (Accordion with Framer Motion)</h2>
      {faqs.map((faq, index) => (
        <div
          key={index}
          style={{
            border: "1px solid #ccc",
            marginBottom: "10px",
            borderRadius: "8px",
            overflow: "hidden",
            color:"#000"
          }}
        >
          <div
            onClick={() => toggleFAQ(index)}
            style={{
              padding: "10px",
              cursor: "pointer",
              background: "#f7f7f7",
              fontWeight: "bold",
            }}
          >
            {faq.question}
          </div>

          <AnimatePresence>
            {openIndex === index && (
              <motion.div
                key="content"
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.4, ease: "easeInOut" }}
                style={{ overflow: "hidden", background: "#fff", padding: "10px" }}
              >
                {faq.answer}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ))}
    </div>
    </>
    
  );
}
