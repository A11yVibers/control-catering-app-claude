import { Link } from 'react-router-dom';
import { usePageTitle } from '../hooks/usePageTitle';
import { MIN_PORTIONS, MAX_PORTIONS, MIN_LEAD_DAYS, MAX_LEAD_DAYS } from '../utils/dateUtils';

export function HomePage() {
  usePageTitle('Home');

  return (
    <>
      <section className="page-header">
        <h1>Homemade catering, made to order</h1>
        <p>
          Homestead Catering prepares fresh, homemade meals for pickup. Choose a pickup date, build your order from
          that day&apos;s menu, and pick up ready-to-serve food for your gathering.
        </p>
        <p>
          <Link to="/menu" className="button button-primary">
            View the menu and start an order
          </Link>
        </p>
      </section>

      <section aria-labelledby="how-it-works-heading">
        <h2 id="how-it-works-heading">How ordering works</h2>
        <ul>
          <li>Every day of the week has its own menu of 10 homemade dishes.</li>
          <li>
            Orders must be placed at least {MIN_LEAD_DAYS} days and at most {MAX_LEAD_DAYS} days before your pickup
            date.
          </li>
          <li>
            Orders serve between {MIN_PORTIONS} and {MAX_PORTIONS} people, so plan your total portions accordingly.
          </li>
          <li>Pay by cash or card when you pick up your order — no online payment required.</li>
        </ul>
      </section>
    </>
  );
}
