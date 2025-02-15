// coinFaq.jsx
import React, { useState } from 'react';
import MuiAccordion from '@mui/material/Accordion';
import MuiAccordionSummary from '@mui/material/AccordionSummary';
import MuiAccordionDetails from '@mui/material/AccordionDetails';
import Typography from '@mui/material/Typography';
import { Grid, styled } from '@mui/material';
import DarkExpand from '@assets/icons/darkexpand';
import DarkCollapse from '@assets/icons/darkcollapse';

// Styled Components
const AccordionStyled = styled(MuiAccordion)({
  margin: '1.5rem 0rem',
  background: 'rgba(0,0,0,0)',
  color: '#FFFFFF',
  border: '1px solid rgba(0, 0, 0, 0.125)',
  boxShadow: 'none',
  '&:not(:last-child)': {
    borderBottom: 0
  },
  '&:before': {
    display: 'none'
  },
  '& .Mui-expanded': {
    margin: 'auto'
  }
});

const AccordionSummaryStyled = styled(MuiAccordionSummary)({
  backgroundColor: 'rgba(0,0,0,0)',
  borderBottom: '1px solid rgba(0, 0, 0, 0.125)',
  marginBottom: -1,
  minHeight: 56,
  '& .Mui-expanded': {
    minHeight: 56
  },
  '& .MuiAccordionSummary-content': {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center'
  }
});

const AccordionDetailsStyled = styled(MuiAccordionDetails)({
  padding: '16px',
  borderBottom: '0.5px solid rgba(255,255,255,0.4)',
  '& p': {
    marginBottom: '1rem',
    color: '#FFFFFF' // Ensures paragraph text is white
  },
  '& a': {
    color: '#e0b36a',
    textDecoration: 'none'
  },
  '& a:hover': {
    color: '#aa813e'
  },
  '& ol, & ul': {
    listStyle: 'auto'
  }
});

// No Result Component (Optional)
const NoResultComponent = () => {
  return (
    <div
      className="faq-no-result__container"
      style={{ textAlign: 'center', color: '#FFFFFF' }}
    >
      <Typography variant="h5" component="div">
        No FAQs available at the moment.
      </Typography>
    </div>
  );
};

// CoinFaq Component
const CoinFaq = ({ faqs }) => {
  const [expanded, setExpanded] = useState(false);

  const handleChange = panel => (event, isExpanded) => {
    setExpanded(isExpanded ? panel : false);
  };

  return (
    <div
      className="coin-faq__wrapper"
      style={{ padding: '2rem', backgroundColor: '#1a1919' }}
    >
      <section
        className="coin-faq__section"
        style={{
          maxWidth: '1200px', // Increased maxWidth
          width: '100%', // Ensure it takes full width up to maxWidth
          margin: '0 auto',
          padding: '0 1rem' // Add horizontal padding
        }}
      >
        <div
          className="coin-faq__heading"
          style={{ textAlign: 'center', marginBottom: '2rem' }}
        >
          <h2
            className="coin-faq__title"
            style={{ color: '#FFFFFF', fontSize: '2rem' }}
          >
            Frequently Asked Questions
          </h2>
        </div>
        <Grid container>
          <Grid item xs={12}>
            {faqs && faqs.length > 0 ? (
              faqs.map(
                (faq, index) =>
                  faq.answer && (
                    <AccordionStyled
                      square
                      expanded={expanded === `panel${index}`}
                      onChange={handleChange(`panel${index}`)}
                      key={`coin-faq-${faq.question}-${index}`} // Ensure unique key
                      aria-labelledby={`panel${index}-header`}
                      id={`panel${index}-content`}
                    >
                      <AccordionSummaryStyled
                        aria-controls={`panel${index}-content`}
                        id={`panel${index}-header`}
                      >
                        <Typography
                          variant="h5"
                          className="question-text content"
                          component="h3" // Render FAQ question as h3
                          style={{ color: '#FFFFFF' }}
                        >
                          {faq.question}
                        </Typography>
                        {expanded === `panel${index}` ? (
                          <DarkCollapse style={{ fill: 'rgba(0,0,0, 0)' }} />
                        ) : (
                          <DarkExpand style={{ fill: 'rgba(0,0,0, 0)' }} />
                        )}
                      </AccordionSummaryStyled>
                      <AccordionDetailsStyled>
                        <Typography
                          component="div"
                          style={{ color: '#FFFFFF' }}
                        >
                          {faq.answer}
                        </Typography>
                      </AccordionDetailsStyled>
                    </AccordionStyled>
                  )
              )
            ) : (
              <NoResultComponent />
            )}
          </Grid>
        </Grid>
      </section>
    </div>
  );
};

export default CoinFaq;
