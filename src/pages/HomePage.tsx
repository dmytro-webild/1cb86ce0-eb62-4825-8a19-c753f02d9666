import HeroShapeSplit from "@/components/sections/hero/HeroShapeSplit";
import AboutStatementBand from "@/components/sections/about/AboutStatementBand";
import ServicesGhostList from "@/components/sections/features/ServicesGhostList";
import PricingScopeColumns from "@/components/sections/pricing/PricingScopeColumns";
import TestimonialPortraitQuote from "@/components/sections/testimonial/TestimonialPortraitQuote";
import FaqHairlineIndex from "@/components/sections/faq/FaqHairlineIndex";
import ContactUnderlineForm from "@/components/sections/contact/ContactUnderlineForm";
import ModelStage from "@/components/kit/ModelStage";
import LoaderWordmarkHandoff from "@/components/loaders/LoaderWordmarkHandoff";

export default function HomePage() {
  return (
    <>
      <ModelStage
        shape="ribbon"
        fixed={{
          sm: {
            y: 0.8,
            scale: 0.7
          },
          scroll: {
            rotate: 540,
            tilt: 14,
            scale: 0.08,
            x: 0.05
          }
        }}
        dpr={{
          lg: 1.5,
          sm: 1.25
        }}
      />

      <LoaderWordmarkHandoff
        brand="Corner Pocket"
      />

      <div id="hero" data-webild-section="HeroShapeSplit" data-webild-section-id="HeroShapeSplit-1" data-section="hero" className="relative z-[45]">
        <HeroShapeSplit
          tag="Federal Way"
          title="Real tables, late nights, zero pretense"
          description="Veteran-owned pool hall with 8 pool tables, 4 carom tables, and ping pong."
          primaryButton={{
            text: "Get directions",
            href: "#contact"
          }}
          secondaryButton={{
            text: "Check rates",
            href: "#pricing"
          }}
          scrollLabel="Scroll to explore"
          introDelay={1.7}
        />
      </div>

      <div id="about" data-webild-section="AboutStatementBand" data-webild-section-id="AboutStatementBand-1" data-section="about" className="relative z-[45]">
        <AboutStatementBand
          tag="01 / ABOUT US"
          title="Federal Way's authentic veteran-owned pool hall for classic games and chill late nights."
          description="Corner Pocket features 8 pool tables, 4 carom tables, and ping pong. Grab a cue, enjoy great music, and hang out in a relaxed atmosphere."
          button={{
            text: "View game rates",
            href: "#pricing"
          }}
          visionTag="02 / THE GAME"
          items={[
            {
              title: "8 POOL TABLES"
            },
            {
              title: "4 CAROM TABLES"
            },
            {
              title: "PING PONG"
            },
            {
              title: "OPEN LATE"
            }
          ]}
          line="✦ Classic games in Federal Way."
        />
      </div>

      <div id="services" data-webild-section="ServicesGhostList" data-webild-section-id="ServicesGhostList-1" data-section="services" className="relative z-[45]">
        <ServicesGhostList
          tag="Game Floor Setup"
          items={[
            {
              title: "8 Pool Tables",
              description: "Standard felt tables with focused overhead lighting and plenty of shooting space."
            },
            {
              title: "4 Carom Tables",
              description: "Pocketless billiard tables maintained for precision cushion shots and smooth play."
            },
            {
              title: "Ping Pong Tables",
              description: "Four full-size table tennis stations equipped with paddles and balls for fast rallies."
            },
            {
              title: "House Cue Setup",
              description: "Quality cues, chalk, bridges, and racks available at every table when you play.",
              button: {
                text: "View hourly rates",
                href: "#pricing"
              }
            }
          ]}
          description="Spacious hall layout with high-contrast lighting over every game table."
        />
      </div>

      <div id="pricing" data-webild-section="PricingScopeColumns" data-webild-section-id="PricingScopeColumns-1" data-section="pricing" className="relative z-[45]">
        <PricingScopeColumns
          tag="Rates"
          title="Clear hourly pricing"
          description="Pay for the time you play, no membership needed. All game equipment is included in our hourly rates."
          items={[
            {
              title: "Pool Tables",
              description: "Full access to our pool and carom game tables.",
              price: "$25",
              period: "/ hour",
              specs: [
                {
                  label: "Equipment",
                  value: "Cues and balls included"
                },
                {
                  label: "Tables",
                  value: "8 pool & 4 carom"
                },
                {
                  label: "Hours",
                  value: "Open daily until 1 AM"
                },
                {
                  label: "Access",
                  value: "Walk-ins welcome"
                }
              ],
              button: {
                text: "Call to check",
                href: "#contact"
              }
            },
            {
              title: "Ping Pong",
              description: "Spacious ping pong area for group games.",
              price: "$25",
              period: "/ hour",
              specs: [
                {
                  label: "Equipment",
                  value: "Paddles and balls included"
                },
                {
                  label: "Tables",
                  value: "4 ping pong tables"
                },
                {
                  label: "Hours",
                  value: "Open daily until 1 AM"
                },
                {
                  label: "Access",
                  value: "Walk-ins welcome"
                }
              ],
              button: {
                text: "Call to check",
                href: "#contact"
              }
            }
          ]}
        />
      </div>

      <div id="testimonial" data-webild-section="TestimonialPortraitQuote" data-webild-section-id="TestimonialPortraitQuote-1" data-section="testimonial" className="relative z-[45]">
        <TestimonialPortraitQuote
          label="Player Reviews"
          title="What players say"
          items={[
            {
              quote: "Overall it's a good place to play some pool, I like the authenticity of the place. Easy, simple, and chill.",
              name: "Christian Contreras",
              role: "Local Guide",
              imageSrc: "https://img.b2bpic.net/free-photo/medium-shot-elegant-guys-playing-billiard_23-2148299275.jpg",
              imageAlt: "two men playing billiards"
            },
            {
              quote: "Felt like a classic pool hall. Played pool, had a diet coke. Had a good time.",
              name: "Tim Pearson",
              role: "Regular Visitor",
              imageSrc: "https://img.b2bpic.net/free-photo/medium-shot-boy-playing-billiard_23-2148299270.jpg",
              imageAlt: "man playing billiards"
            },
            {
              quote: "Great spot for pool and ping pong! Lots of space, owner plays great music and is very kind.",
              name: "Justin Nguyen",
              role: "Local Guide",
              imageSrc: "https://img.b2bpic.net/free-photo/medium-shot-elegant-man-with-yellow-balls_23-2148299213.jpg",
              imageAlt: "man playing billiards"
            }
          ]}
        />
      </div>

      <div id="faq" data-webild-section="FaqHairlineIndex" data-webild-section-id="FaqHairlineIndex-1" data-section="faq" className="relative z-[45]">
        <FaqHairlineIndex
          tag="06 / FAQ"
          title="Before you drop by"
          items={[
            {
              title: "Is Corner Pocket veteran-owned?",
              description: "Yes, Corner Pocket is proudly veteran-owned, LGBTQ+ friendly, and welcoming to all players in Federal Way."
            },
            {
              title: "What are your opening hours?",
              description: "We are open daily and close late at 1 AM. Drop by anytime for evening pool, carom, or ping pong."
            },
            {
              title: "How much is table rental?",
              description: "Table rental is $25 an hour, giving you access to high-quality tables and equipment."
            },
            {
              title: "Do you serve food and drinks?",
              description: "We keep cold soft drinks stocked at the counter, and several great Korean restaurants are right nearby."
            },
            {
              title: "What game tables do you have?",
              description: "We offer 8 pool tables, 4 carom tables, and ping pong tables with plenty of room around each table."
            }
          ]}
        />
      </div>

      <div id="contact" data-webild-section="ContactUnderlineForm" data-webild-section-id="ContactUnderlineForm-1" data-section="contact" className="relative z-[45]">
        <ContactUnderlineForm
          title="Questions or group visits?"
          fields={[
            {
              name: "name",
              label: "Your name",
              placeholder: "Full name",
              required: true
            },
            {
              name: "email",
              label: "Your email",
              type: "email",
              placeholder: "name@example.com",
              required: true
            },
            {
              name: "phone",
              label: "Phone number",
              type: "tel",
              placeholder: "(253) 334-2372",
              required: false
            },
            {
              name: "message",
              label: "Your message",
              type: "textarea",
              placeholder: "Let us know about your visit or group inquiry",
              required: true
            }
          ]}
          servicesLabel="Inquiry type"
          services={[
            "Pool table",
            "Carom table",
            "Ping pong",
            "Group event",
            "General inquiry"
          ]}
          button={{
            text: "Send message"
          }}
          successText="Thanks for reaching out! We will get back to you soon."
          sendingText="Sending..."
          errorText="Could not send message. Please try again or call us directly."
        />
      </div>
    </>
  );
}
