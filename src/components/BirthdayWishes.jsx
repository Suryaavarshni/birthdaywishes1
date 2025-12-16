import React, { useState, useEffect, useRef } from 'react';
import './BirthdayWishes.css';

// Import your photos - Update these paths with your actual photo filenames
import Photo1 from '../assets/photo1.jpg';
import Photo2 from '../assets/photo2.jpg';
import Photo3 from '../assets/photo3.jpg';
import Photo4 from '../assets/photo4.jpg';
// Import your birthday song - Update this with your actual music filename
import BirthdaySong from '../assets/Birthday_song.mp3';

const BirthdayWishes = () => {
  const [birthdayInput, setBirthdayInput] = useState('');
  const [isCorrectDate, setIsCorrectDate] = useState(false);
  const [showAnimation, setShowAnimation] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const [showMessage, setShowMessage] = useState(false);
  const [currentPhotoIndex, setCurrentPhotoIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);
  
  const correctDate = '14/06/2006';
  
  // Photo gallery data
  const photos = [
    { id: 1, src: Photo1, caption: "Precious Memories" },
    { id: 2, src: Photo2, caption: "Unforgettable Moments" },
    { id: 3, src: Photo3, caption: "Brotherly Love" },
    { id: 4, src: Photo4, caption: "Happy Times Together" }
  ];
  
  const handleInputChange = (e) => {
    const value = e.target.value;
    setBirthdayInput(value);
    
    if (value === correctDate) {
      setIsCorrectDate(true);
      setTimeout(() => {
        setShowAnimation(true);
      }, 300);
      
      setTimeout(() => {
        setShowConfetti(true);
        setShowMessage(true);
        // Start playing music automatically
        if (audioRef.current) {
          audioRef.current.volume = 0.7; // Set volume to 70%
          audioRef.current.play().then(() => {
            setIsPlaying(true);
            console.log("Music started playing automatically!");
          }).catch(e => {
            console.log("Auto-play prevented, user interaction required:", e);
            // Show a message to click play if auto-play is blocked
          });
        }
      }, 800);
    } else {
      setIsCorrectDate(false);
      setShowAnimation(false);
      setShowMessage(false);
      // Stop music if incorrect date
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.currentTime = 0;
        setIsPlaying(false);
      }
    }
  };

  const handleNextPhoto = () => {
    setCurrentPhotoIndex((prevIndex) => 
      prevIndex === photos.length - 1 ? 0 : prevIndex + 1
    );
  };

  const handlePrevPhoto = () => {
    setCurrentPhotoIndex((prevIndex) => 
      prevIndex === 0 ? photos.length - 1 : prevIndex - 1
    );
  };

  // Add a play button overlay in case auto-play is blocked
  const handleManualPlay = () => {
    if (audioRef.current && !isPlaying) {
      audioRef.current.play().then(() => {
        setIsPlaying(true);
      });
    }
  };

  useEffect(() => {
    if (showConfetti) {
      const timer = setTimeout(() => {
        setShowConfetti(false);
      }, 15000);
      return () => clearTimeout(timer);
    }
  }, [showConfetti]);

  // Auto-rotate photos when gallery is shown
  useEffect(() => {
    if (showMessage) {
      const interval = setInterval(() => {
        setCurrentPhotoIndex((prevIndex) => 
          prevIndex === photos.length - 1 ? 0 : prevIndex + 1
        );
      }, 4000); // Change photo every 4 seconds
      
      return () => clearInterval(interval);
    }
  }, [showMessage]);

  const renderConfetti = () => {
    const confettiCount = 150;
    return Array.from({ length: confettiCount }).map((_, i) => {
      const randomColor = Math.random() > 0.5 ? '#a0153e' : '#ffd700';
      const randomShape = Math.random() > 0.5 ? 'circle' : 'rectangle';
      
      return (
        <div 
          key={i} 
          className={`confetti ${randomShape}`}
          style={{
            left: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 5}s`,
            backgroundColor: randomColor,
            width: `${Math.random() * 12 + 6}px`,
            height: `${Math.random() * 12 + 6}px`,
            transform: `rotate(${Math.random() * 360}deg)`,
          }}
        />
      );
    });
  };

  const surpriseMessages = [
    "Happy Birthday to the world's best brother! 🎉",
    "Wishing you endless joy and success! 🥳",
    "May all your dreams come true this year! ✨",
    "Here's to another year of amazing adventures! 🌟",
    "You deserve the absolute best! 🎂"
  ];

  return (
    <div className="birthday-container">
      {/* Background Elements */}
      <div className="background-decoration">
        <div className="golden-sparkle sparkle-1"></div>
        <div className="golden-sparkle sparkle-2"></div>
        <div className="golden-sparkle sparkle-3"></div>
        <div className="wine-dot dot-1"></div>
        <div className="wine-dot dot-2"></div>
        <div className="wine-dot dot-3"></div>
      </div>
      
      {/* Curtains */}
      <div className="curtain left-curtain">
        <div className="curtain-fold"></div>
        <div className="curtain-tassel"></div>
      </div>
      <div className="curtain right-curtain">
        <div className="curtain-fold"></div>
        <div className="curtain-tassel"></div>
      </div>
      
      {/* Hidden Audio Element */}
      <audio 
        ref={audioRef} 
        loop
        preload="auto"
        onEnded={() => setIsPlaying(false)}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
      >
        <source src={BirthdaySong} type="audio/mpeg" />
        Your browser does not support the audio element.
      </audio>
      
      {/* Play button overlay in case auto-play is blocked */}
      {showMessage && !isPlaying && (
        <div className="music-play-overlay" onClick={handleManualPlay}>
          <div className="play-overlay-content">
            <div className="play-icon">▶️</div>
            <p className="play-text">Click to play birthday music</p>
          </div>
        </div>
      )}
      
      {/* Main Content */}
      <div className="main-content">
        {/* Top Banner */}
        <header className="birthday-header">
          <div className="golden-ribbon"></div>
          <div className="header-content">
            <h1 className="main-title">🎂 Happy Birthday, Anneyyy! 🎂</h1>
            <p className="subtitle">A Special Surprise Just For You Thangoooo!!!❤️</p>
          </div>
          <div className="golden-ribbon"></div>
        </header>
        
        {/* Confetti */}
        {showConfetti && (
          <div className="confetti-container">
            {renderConfetti()}
          </div>
        )}
        
        {/* Decorative Elements */}
        <div className="decorations">
          <div className="decoration flower-1">🌹</div>
          <div className="decoration flower-2">🌸</div>
          <div className="decoration balloon-1">🎈</div>
          <div className="decoration balloon-2">🎈</div>
          <div className="decoration gift-1">🎁</div>
          <div className="decoration gift-2">🎁</div>
        </div>
        
        {/* Heart Centerpiece */}
        <div className="heart-centerpiece">
          <div className={`heart ${isCorrectDate ? 'glowing' : ''} ${showAnimation ? 'burst' : ''}`}>
            <div className="heart-content">
              <div className="heart-label">
                <span className="label-text">Enter my birthday</span>
                <span className="label-hint">(DD/MM/YYYY)</span>
              </div>
              <input
                type="text"
                value={birthdayInput}
                onChange={handleInputChange}
                placeholder="14/06/2006"
                className={`birthday-input ${isCorrectDate ? 'success' : ''}`}
              />
              {isCorrectDate && (
                <div className="success-indicator">
                  <span className="checkmark">✓</span>
                  <span className="success-text">Perfect! Let's celebrate!</span>
                </div>
              )}
            </div>
          </div>
          
          {/* Celebration Message with Gallery */}
          {showMessage && (
            <div className="celebration-message">
              <div className="message-box">
                <h2 className="celebration-title">🎉 HAPPY BIRTHDAY! 🎉 இனிய பிறந்தநாள் வாழ்த்துக்கள்</h2>
                
                <div className="message-content">
                  {surpriseMessages.map((message, index) => (
                    <p key={index} className="surprise-message" style={{animationDelay: `${index * 0.3}s`}}>
                      {message}
                    </p>
                  ))}
                </div>
                
                {/* Memory Gallery Section */}
                <div className="memory-gallery-inside">
                  <h3 className="gallery-title-inside">💖 Our Precious Memories 💖</h3>
                  
                  <div className="photo-viewer-inside">
                    <button className="nav-btn-inside prev-btn" onClick={handlePrevPhoto}>
                      ❮
                    </button>
                    
                    <div className="main-photo-container-inside">
                      <div className="photo-frame-inside">
                        <img 
                          src={photos[currentPhotoIndex].src} 
                          alt={`Memory ${currentPhotoIndex + 1}`}
                          className="main-photo-inside"
                        />
                        <div className="photo-caption-inside">
                          <span className="caption-text-inside">{photos[currentPhotoIndex].caption}</span>
                          <span className="photo-counter-inside">{currentPhotoIndex + 1} / {photos.length}</span>
                        </div>
                      </div>
                    </div>
                    
                    <button className="nav-btn-inside next-btn" onClick={handleNextPhoto}>
                      ❯
                    </button>
                  </div>
                  
                  {/* Photo Thumbnails */}
                  <div className="photo-thumbnails-inside">
                    {photos.map((photo, index) => (
                      <div 
                        key={photo.id}
                        className={`thumbnail-inside ${index === currentPhotoIndex ? 'active' : ''}`}
                        onClick={() => setCurrentPhotoIndex(index)}
                      >
                        <img 
                          src={photo.src} 
                          alt={`Thumbnail ${index + 1}`}
                          className="thumbnail-img-inside"
                        />
                        <div className="thumbnail-overlay-inside"></div>
                      </div>
                    ))}
                  </div>
                  
                  {/* Music Indicator */}
                  <div className="music-indicator">
                    <span className="music-note">🎵</span>
                    <span className="music-playing-text">
                      {isPlaying ? "Birthday music is playing!" : "Click to play birthday music"}
                    </span>
                    {!isPlaying && (
                      <button className="play-music-btn" onClick={handleManualPlay}>
                        ▶ Play
                      </button>
                    )}
                  </div>
                </div>
                
                <div className="personal-message">
                  <p>Dear Annaaahhh,</p>
                  <p>On your special day, I want you to know how much you mean to me.</p>
                  <p>You're not just my brother, but my best friend and my greatest supporter.</p>
                  <p>May this year bring you closer to all your dreams and aspirations!</p>
                  <p className="signature">With all my love,   <br/>Your Thangachiii ❤️</p>
                </div>
                
                <div className="celebration-icons">
                  <span>🎂</span>
                  <span>🎁</span>
                  <span>✨</span>
                  <span>🥳</span>
                  <span>🎈</span>
                </div>
              </div>
            </div>
          )}
        </div>
        
        {/* Birthday Wish */}
        <div className="birthday-wish">
          <div className="wish-card">
            <h3 className="wish-title">My Heartfelt Wish For You Navin!!!</h3>
            <p className="wish-text">
              On this special day, I wish you infinite happiness, boundless joy, and success in all your endeavors. 
              May your life be filled with love, laughter, and beautiful moments that create everlasting memories.
            </p>
            <p className="wish-text">
              You're not just my brother, you're my confidant, my partner in crime, and my greatest blessing. 
              Thank you for always being there for me Mr.Arunpravin.
            </p>
            
            <div className="wish-footer">
              <span className="wine-accent"></span>
              <span className="golden-accent"></span>
            </div>
          </div>
        </div>
        
        {/* Footer */}
        <footer className="birthday-footer">
          <div className="footer-ribbon">
            <span className="footer-text">Made with ❤️ for the best brother in the world gunduu</span>
            <span className="footer-date">December 17, 2025</span>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default BirthdayWishes;