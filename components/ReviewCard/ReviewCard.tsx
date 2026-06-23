/* ============================================================
   ReviewCard — User Review Card
   ============================================================ */
'use client';

import { Star } from 'lucide-react';
import type { Review } from '@/lib/database.types';
import { formatDate, generateStars } from '@/lib/utils';
import styles from './ReviewCard.module.css';

interface ReviewCardProps {
  review: Review;
}

export default function ReviewCard({ review }: ReviewCardProps) {
  const stars = generateStars(review.rating);
  const initial = review.user_name.charAt(0).toUpperCase();

  return (
    <article className={styles.card}>
      {/* Avatar */}
      <div className={styles.avatar} aria-hidden="true">
        {initial}
      </div>

      {/* Content */}
      <div className={styles.content}>
        <div className={styles.header}>
          <h4 className={styles.userName}>{review.user_name}</h4>
          <time className={styles.date} dateTime={review.created_at}>
            {formatDate(review.created_at)}
          </time>
        </div>

        {/* Star Rating */}
        <div className={styles.stars} aria-label={`Rating: ${review.rating} out of 5`}>
          {stars.map((type, index) => (
            <Star
              key={index}
              className={
                type === 'full'
                  ? styles.starFull
                  : type === 'half'
                    ? styles.starHalf
                    : styles.starEmpty
              }
            />
          ))}
        </div>

        {/* Comment */}
        {review.comment && (
          <p className={styles.comment}>{review.comment}</p>
        )}
      </div>
    </article>
  );
}
