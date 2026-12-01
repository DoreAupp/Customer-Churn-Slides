import React from "react";
import art from "../assets/images/cart.webp";
import { Users, BookOpen } from "deck-icons";

export const meta = {
  title: "Project introduction",
  seconds: 18,
  notes:
    "Open with the decision a retailer faces. Which customers are at risk, and what could the business test to help them stay? Introduce Buntha and Dore.",
};

export default function Slide1() {
  return (
    <article className="slide cover">
      <div className="cover-text">
        <div className="eyebrow">
          <i />
          Final project presentation
        </div>
        <h1>
          Predicting
          <br />
          Customer Churn
          <br />
          <span>in E-Commerce</span>
        </h1>
        <p className="cover-description">
          Using customer engagement and purchase history
          <br />
          to understand and predict churn.
        </p>
        <div className="cover-meta">
          <div>
            <Users />
            <section>
              <small>Presented by</small>
              <b>Buntha &amp; Dore</b>
            </section>
          </div>
          <div>
            <BookOpen />
            <section>
              <small>Course</small>
              <b>INS-605 · Data Analysis II</b>
            </section>
          </div>
        </div>
      </div>
      <figure className="cover-figure">
        <div className="plate">
          <span>FIG. 01</span>
          <span className="registration">+</span>
        </div>
        <img
          src={art}
          alt="Illustrated wire shopping cart carrying blue, coral and cream parcels"
        />
        <figcaption>
          <span className="legend-dot" /> E-commerce customer behavior
        </figcaption>
      </figure>
    </article>
  );
}
