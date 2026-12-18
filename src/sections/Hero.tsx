import { useState } from 'react'
import { profile } from '../data/profile'

export default function Hero() {
  const [photoFailed, setPhotoFailed] = useState(false)

  return (
    <section id="home" className="hero">
      <div className="container hero-grid">
        <div className="hero-text">
          <p className="hero-location">{profile.location}</p>
          <h1>{profile.name}</h1>
          <p className="hero-title">{profile.title}</p>
          {profile.intro && <p>{profile.intro}</p>}
          <div className="hero-actions">
            <a className="btn btn-primary" href="#projects">View My Projects</a>
            <a className="btn btn-outline" href="#about">About Me</a>
            <a className="btn btn-outline" href="#contact">Contact Me</a>
          </div>
        </div>

        <div className="hero-photo-frame">
          {photoFailed ? (
            <div className="hero-initials" aria-hidden="true">{profile.initials}</div>
          ) : (
            <img
              src={profile.photo}
              alt={`Portrait of ${profile.name}`}
              width={400}
              height={400}
              onError={() => setPhotoFailed(true)}
            />
          )}
        </div>
      </div>
    </section>
  )
}