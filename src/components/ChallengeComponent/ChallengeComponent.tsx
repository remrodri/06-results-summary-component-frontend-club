import styles from "./ChallengeComponent.module.css";
import iconReaction from "../../assets/icon-reaction.svg";
import iconMemory from "../../assets/icon-memory.svg";
import iconVerbal from "../../assets/icon-verbal.svg";
import iconVisual from "../../assets/icon-visual.svg";

const ChallengeComponent = () => {
  return (
    <div className={styles.cardContainer}>
      <section className={styles.scoreContainer}>
        <p className={styles.scoreTitle}>Your result</p>
        <div className={styles.scoreCircle}>
          <p className={styles.score}>76</p>
          <p className={styles.scoreOutOf}>of 100</p>
        </div>
        <p className={styles.scoreGrade}>Great</p>
        <p className={styles.scoreDescription}>
          You scored higher than 65% of people who have taken these tests
        </p>
      </section>
      <section className={styles.summaryContainer}>
        <p className={styles.summaryTitle}>Summary</p>
        <div className={styles.summaryItems}>
          <div className={styles.summaryItem}>
            <div className={styles.summaryItemCategory}>
              <img src={iconReaction} alt="Reaction" />
              <p className={styles.summaryItemTitle}>Reaction</p>
            </div>
            <p className={styles.summaryItemScore}>
              <span className={styles.summaryItemScoreBold}>80</span> / 100
            </p>
          </div>
          <div className={styles.summaryItem}>
            <div className={styles.summaryItemCategory}>
              <img src={iconMemory} alt="Memory" />
              <p className={styles.summaryItemTitle}>Memory</p>
            </div>
            <p className={styles.summaryItemScore}>
              <span className={styles.summaryItemScoreBold}>92</span> / 100
            </p>
          </div>
          <div className={styles.summaryItem}>
            <div className={styles.summaryItemCategory}>
              <img src={iconVerbal} alt="Verbal" />
              <p className={styles.summaryItemTitle}>Verbal</p>
            </div>
            <p className={styles.summaryItemScore}>
              <span className={styles.summaryItemScoreBold}>65</span> / 100
            </p>
          </div>
          <div className={styles.summaryItem}>
            <div className={styles.summaryItemCategory}>
              <img src={iconVisual} alt="Visual" />
              <p className={styles.summaryItemTitle}>Visual</p>
            </div>
            <p className={styles.summaryItemScore}>
              <span className={styles.summaryItemScoreBold}>72</span> / 100
            </p>
          </div>
        </div>
        <div className={styles.buttonContainer}>
          <button className={styles.continueButton}>Continue</button>
        </div>
      </section>
    </div>
  );
};

export default ChallengeComponent;
