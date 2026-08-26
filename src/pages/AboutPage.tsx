import { usePageTitle } from '../hooks/usePageTitle';

export function AboutPage() {
  usePageTitle('About');

  return (
    <>
      <div className="page-header">
        <h1>About Homestead Catering</h1>
        <p>Homemade food, cooked in small batches, for pickup near you.</p>
      </div>

      <div className="about-grid">
        <section aria-labelledby="story-heading">
          <h2 id="story-heading">Our story</h2>
          <p>
            Homestead Catering started in 2016 as a weekend meal-prep service for neighbors who wanted a home-cooked
            dinner without the cooking. Today we prepare a rotating weekly menu of protein, vegetarian, and side
            dishes, cooked fresh in small batches and ready for pickup on the day you choose.
          </p>
          <p>
            Every dish is made from scratch using ingredients from local suppliers whenever possible. We keep our
            menu small on purpose — it lets us focus on doing a short list of dishes really well, rather than a long
            list adequately.
          </p>
        </section>

        <section aria-labelledby="approach-heading">
          <h2 id="approach-heading">How we work</h2>
          <ul>
            <li>Menus rotate by day of the week, so there is always something different to try.</li>
            <li>Every order is cooked to order for your chosen pickup date — nothing sits in a warmer.</li>
            <li>Orders serve groups of 6 to 30 people, making us a good fit for family gatherings, office lunches, and small events.</li>
            <li>Pickup only — we do not currently offer delivery.</li>
          </ul>
        </section>
      </div>
    </>
  );
}
