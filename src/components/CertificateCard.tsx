import { useState } from 'react'
import type { Training } from '../data/education'

export default function CertificateCard({ item }: { item: Training }) {
  const [imageFailed, setImageFailed] = useState(false)

  return (
    <article className="card cert-card">
      {item.image && !imageFailed && (
        <img
          className="cert-img"
          src={item.image}
          alt={`${item.label}: ${item.title}`}
          loading="lazy"
          onError={() => setImageFailed(true)}
        />
      )}
      <div className="cert-body">
        <span className="tag">{item.label}</span>
        <h4>{item.title}</h4>
        <p>
          {item.date}
          <br />
          {item.place}
          <br />
          Organized by {item.organizer}
        </p>
      </div>
    </article>
  )
}