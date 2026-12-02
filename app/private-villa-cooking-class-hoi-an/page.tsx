import type { Metadata } from "next";
import { VillaCookingBooking } from "@/components/villa-cooking-booking";
import styles from "./villa-cooking.module.css";

const title = "Private Villa Cooking Class in Hoi An";
const description = "Cook three Vietnamese dishes and make a dipping sauce at your private villa in Hoi An. A three-hour class with ingredients, a meal and take-home recipes included.";
const path = "/private-villa-cooking-class-hoi-an";
const hero = "/images/villa-cooking/class-at-a-villa.webp";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: path },
  openGraph: { title, description, url: path, images: [{ url: "/og.png", width: 1200, height: 630, alt: "Hoi An Local Days" }] },
};

const menu = [
  { image: "green-papaya-salad", name: "Green papaya salad", vietnamese: "Gỏi đu đủ", alt: "Green papaya salad served on a banana leaf" },
  { image: "fried-spring-rolls", name: "Fried spring rolls", vietnamese: "Ram chiên", alt: "Crisp spring rolls with dipping sauce" },
  { image: "banh-xeo", name: "Crispy Vietnamese pancakes", vietnamese: "Bánh xèo", alt: "Golden bánh xèo folded around bean sprouts" },
  { image: "dipping-sauce", name: "Vietnamese dipping sauce", vietnamese: "Nước chấm", alt: "Vietnamese dipping sauce with chilli and garlic" },
];

export default function PrivateVillaCookingClassPage() {
  return (
    <main className={`transfer-page ${styles.page}`}>
      <div className={`services-wrap ${styles.layout}`}>
        <div>
          <p className="services-eyebrow">A private cooking class in Hoi An</p>
          <h1>Cook Vietnamese food at your villa.</h1>
          <p className={styles.intro}>Learn how to prepare and cook three Vietnamese dishes in your own space. From shredding green papaya to rolling spring rolls and making crisp bánh xèo, you’ll work with the ingredients from the start, then sit down to enjoy what you made.</p>
          <a className={`services-button services-button-dark ${styles.jump}`} href="#booking">Request a class</a>
          <img className={styles.hero} src={hero} width={840} height={1120} alt="Cooking class guests shredding green papaya and carrots around a table" fetchPriority="high" />
          <dl className={styles.facts}>
            <div><dt>Duration</dt><dd>3 hours</dd></div>
            <div><dt>Start times</dt><dd>10 AM or 5 PM</dd></div>
            <div><dt>Location</dt><dd>Your villa or house</dd></div>
          </dl>
          <section aria-labelledby="villa-menu">
            <h2 id="villa-menu">What you’ll make</h2>
            <ul className={styles.menu}>
              {menu.map((dish) => <li key={dish.image}>
                <img src={`/images/villa-cooking/${dish.image}.webp`} alt={dish.alt} loading="lazy" />
                <strong>{dish.name}</strong><span lang="vi">{dish.vietnamese}</span>
              </li>)}
            </ul>
          </section>
          <section className={styles.included} aria-labelledby="villa-included">
            <h2 id="villa-included">What’s included</h2>
            <ul>
              <li>A three-hour private class with an English-speaking instructor</li>
              <li>All ingredients and cooking equipment</li>
              <li>A meal with the three dishes and dipping sauce you make, plus one surprise local dish prepared in advance by our chef</li>
              <li>Take-home recipes for all three dishes and the dipping sauce</li>
              <li>Setup and cleanup at your villa</li>
            </ul>
          </section>
        </div>
        <VillaCookingBooking />
      </div>
    </main>
  );
}
