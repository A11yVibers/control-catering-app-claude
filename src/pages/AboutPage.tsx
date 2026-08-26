import { BUSINESS } from '../data/business'

export default function AboutPage() {
  return (
    <div className="page about-page">
      <h1>About {BUSINESS.name}</h1>
      <p className="tagline">{BUSINESS.tagline}</p>

      {BUSINESS.about.map((paragraph, idx) => (
        <p key={idx}>{paragraph}</p>
      ))}

      <section className="about-facts">
        <div>
          <h2>Founded</h2>
          <p>{BUSINESS.founded}</p>
        </div>
        <div>
          <h2>Owner</h2>
          <p>{BUSINESS.ownerName}</p>
        </div>
        <div>
          <h2>Pickup location</h2>
          <p>{BUSINESS.address}</p>
        </div>
        <div>
          <h2>Pickup hours</h2>
          <p>{BUSINESS.pickupHours}</p>
        </div>
        <div>
          <h2>How ordering works</h2>
          <p>
            Order between {BUSINESS.minLeadDays} and {BUSINESS.maxLeadDays} days ahead of your pickup date,
            for groups of {BUSINESS.minPortion} to {BUSINESS.maxPortion} people, so we can shop and cook
            everything fresh.
          </p>
        </div>
      </section>
    </div>
  )
}
