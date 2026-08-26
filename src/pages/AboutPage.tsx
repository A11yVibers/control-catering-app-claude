export default function AboutPage() {
  return (
    <div className="page about-page">
      <h1>About Homestyle Table Catering</h1>
      <img
        src="https://picsum.photos/seed/homestyle-table-kitchen/900/420"
        alt="Homestyle Table Catering kitchen"
        className="about-hero-image"
      />
      <section>
        <p>
          Homestyle Table Catering started in a home kitchen with one goal: bring real, made-from-scratch cooking to
          gatherings that deserve better than mass-produced trays. Every dish on our menu is developed and tested at
          home before it ever reaches your table, and each week&rsquo;s recipes rotate through a set of seven daily
          menus so there&rsquo;s always something new to try.
        </p>
        <p>
          We keep our operation small and intentional. Orders are prepared in small batches for pickup, using fresh
          ingredients sourced from local markets whenever possible. Because we cook to order, we ask that orders be
          placed at least two days ahead (and no more than two weeks out) so we can plan and shop with care.
        </p>
        <p>
          Whether you&rsquo;re feeding a small office lunch or a family gathering of thirty, our menu is built around
          flexible portioning — mix and match proteins, vegetarian mains and sides to build a spread that fits your
          group.
        </p>
      </section>
      <section>
        <h2>Our approach</h2>
        <ul className="about-list">
          <li>Scratch-made recipes, no shortcuts or pre-made mixes.</li>
          <li>A different menu for every day of the week.</li>
          <li>Small-batch cooking, picked up fresh — no delivery, no reheating in transit.</li>
          <li>Clear nutrition and ingredient information for every dish.</li>
        </ul>
      </section>
    </div>
  )
}
