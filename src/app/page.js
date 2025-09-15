"use client";
import React, { useState } from "react";

const Home = () => {
  const [showInvitation, setShowInvitation] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);
  const [showResponse, setShowResponse] = useState(false);
  const [responseType, setResponseType] = useState(""); // "accept" или "decline"

  const handleInviteClick = () => {
    setShowInvitation(true);
    setIsAnimating(true);

    // Animation-г 3 секундийн дараа буцаах
    setTimeout(() => {
      setIsAnimating(false);
    }, 3000);
  };

  const handleAccept = () => {
    setResponseType("accept");
    setShowResponse(true);
    setIsAnimating(true);
  };

  const handleDecline = () => {
    setResponseType("decline");
    setShowResponse(true);
    setIsAnimating(true);
  };

  const closeInvitation = () => {
    setShowInvitation(false);
    setShowResponse(false);
    setIsAnimating(false);
    setResponseType("");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center p-3 sm:p-6">
      <div className="w-full max-w-sm sm:max-w-md">
        {/* Main Card */}
        <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-6 sm:p-8 border border-white/20 shadow-2xl text-center">
          <button
            onClick={handleInviteClick}
            className="w-full bg-gradient-to-r from-rose-500 via-pink-500 to-violet-500 hover:from-rose-600 hover:via-pink-600 hover:to-violet-600 text-white font-semibold py-3 sm:py-4 px-6 sm:px-8 rounded-2xl shadow-lg transform transition-all duration-300 hover:scale-105 hover:shadow-xl active:scale-95 text-sm sm:text-base"
          >
            <span className="flex items-center justify-center space-x-2">
              <span className="text-lg sm:text-xl">🎬</span>
              <span>Урилга нээх</span>
            </span>
          </button>
        </div>

        {/* Invitation Modal */}
        {showInvitation && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-3 sm:p-6">
            <div
              className={`bg-white rounded-3xl w-full max-w-xs sm:max-w-sm shadow-2xl transform transition-all duration-700 overflow-hidden ${
                isAnimating ? "animate-scale-in" : "scale-100"
              }`}
            >
              {!showResponse ? (
                <>
                  {/* Header with gradient */}
                  <div className="bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 p-4 sm:p-6 text-center">
                    <h2 className="text-xl sm:text-2xl font-bold text-white mb-2">
                      🎉 Урилга!
                    </h2>
                    <p className="text-blue-100 text-sm">Кино үзэх урилга</p>
                  </div>

                  {/* Content */}
                  <div className="p-4 sm:p-6">
                    {/* Movie Poster */}
                    <div
                      className={`mb-4 sm:mb-6 flex justify-center ${
                        isAnimating ? "animate-pulse" : ""
                      }`}
                    >
                      <div className="relative">
                        <img
                          src="https://booking.urgoo.mn/CDN/image/entity/FilmAdvertising/HO00001759"
                          alt="Эцсийн зогсоол 2"
                          className="w-24 h-32 sm:w-32 sm:h-44 rounded-xl shadow-lg object-cover border-2 border-gray-200"
                          onError={(e) => {
                            e.target.src =
                              "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTI4IiBoZWlnaHQ9IjE3NiIgdmlld0JveD0iMCAwIDEyOCAxNzYiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIxMjgiIGhlaWdodD0iMTc2IiByeD0iOCIgZmlsbD0iIzM3NDE1MSIvPgo8cGF0aCBkPSJNNTQgNzJMMzggODhIMzJWNjRINThWODhINTJMNTQgNzJaIiBmaWxsPSIjNkI3Mjg4Ci8+CjxjaXJjbGUgY3g9IjY0IiBjeT0iMTA0IiByPSI0IiBmaWxsPSIjNkI3Mjg4Ci8+Cjx0ZXh0IHg9IjY0IiB5PSIxMzIiIGZvbnQtZmFtaWx5PSJzYW5zLXNlcmlmIiBmb250LXNpemU9IjEwIiBmaWxsPSIjNkI3Mjg4IiB0ZXh0LWFuY2hvcj0ibWlkZGxlIj7Qo9GA0LDQs9C00LDQuyDQutC40L3QvjwvdGV4dD4KPC9zdmc+";
                          }}
                        />
                        <div className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-6 h-6 flex items-center justify-center animate-ping">
                          🔥
                        </div>
                      </div>
                    </div>

                    {/* Invitation Message */}
                    <div
                      className={`text-center ${
                        isAnimating ? "animate-fade-in" : ""
                      }`}
                    >
                      <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-3 sm:p-4 mb-4 sm:mb-6 border border-blue-100">
                        <p className="text-sm sm:text-base text-gray-800 font-medium leading-relaxed">
                          Гүнж Б.Бүрэнхатан таныг{" "}
                          <span className="inline-block bg-blue-500 text-white px-2 py-1 rounded-full text-xs sm:text-sm font-bold">
                            20:00
                          </span>{" "}
                          цагт
                        </p>
                        <p className="text-sm sm:text-lg font-bold text-purple-600 mt-2">
                          "Эцсийн зогсоол 2 Сүүлчийн хүргэлт" Уран Сайхны
                        </p>
                        <p className="text-sm sm:text-base text-gray-800 font-medium">
                          кинонд урьж байна! 🍿
                        </p>
                      </div>

                      {/* Movie Details */}
                      <div className="flex flex-col sm:flex-row items-center justify-center space-y-2 sm:space-y-0 sm:space-x-4 text-xs sm:text-sm text-gray-600 mb-4 sm:mb-6">
                        <div className="flex items-center space-x-2 bg-gray-100 px-3 py-1 rounded-full">
                          <span>🕘</span>
                          <span className="font-medium">20:00 (8:00 PM)</span>
                        </div>
                      </div>
                    </div>

                    {/* Response Buttons */}
                    <div className="flex flex-col sm:flex-row gap-3 mb-4">
                      <button
                        onClick={handleAccept}
                        className="flex-1 bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white font-semibold py-3 px-4 rounded-2xl transition-all duration-300 hover:scale-105 text-sm sm:text-base shadow-lg flex items-center justify-center space-x-2"
                      >
                        <span>✅</span>
                        <span>Хүлээн авах</span>
                      </button>
                      <button
                        onClick={handleDecline}
                        className="flex-1 bg-gradient-to-r from-red-500 to-rose-500 hover:from-red-600 hover:to-rose-600 text-white font-semibold py-3 px-4 rounded-2xl transition-all duration-300 hover:scale-105 text-sm sm:text-base shadow-lg flex items-center justify-center space-x-2"
                      >
                        <span>❌</span>
                        <span>Цуцлах</span>
                      </button>
                    </div>

                    {/* Close Button */}
                    <button
                      onClick={closeInvitation}
                      className="w-full bg-gradient-to-r from-gray-400 to-gray-500 hover:from-gray-500 hover:to-gray-600 text-white font-medium py-2 px-4 rounded-xl transition-all duration-300 hover:scale-105 text-xs sm:text-sm shadow-md"
                    >
                      Хаах
                    </button>
                  </div>
                </>
              ) : (
                /* Response Screen */
                <div className="text-center p-6 sm:p-8 relative overflow-hidden">
                  {responseType === "accept" ? (
                    <div
                      className={`${
                        isAnimating ? "animate-gift-explosion" : ""
                      } relative`}
                    >
                      {/* Бэлгийн цацралт анимац */}
                      {isAnimating && (
                        <div className="absolute inset-0 pointer-events-none">
                          {/* Бэлгийн элементүүд */}
                          <div className="animate-confetti-1 absolute top-0 left-1/4">
                            🎁
                          </div>
                          <div className="animate-confetti-2 absolute top-0 right-1/4">
                            🎊
                          </div>
                          <div className="animate-confetti-3 absolute top-1/4 left-1/3">
                            🎉
                          </div>
                          <div className="animate-confetti-4 absolute top-1/4 right-1/3">
                            ✨
                          </div>
                          <div className="animate-confetti-5 absolute top-0 left-1/2">
                            🎁
                          </div>
                          <div className="animate-confetti-6 absolute top-1/3 left-1/6">
                            🎊
                          </div>
                          <div className="animate-confetti-7 absolute top-1/3 right-1/6">
                            💎
                          </div>
                          <div className="animate-confetti-8 absolute top-1/2 left-1/4">
                            🌟
                          </div>
                          <div className="animate-confetti-9 absolute top-1/2 right-1/4">
                            🎁
                          </div>
                          <div className="animate-confetti-10 absolute top-2/3 left-1/3">
                            🎊
                          </div>

                          {/* Цацаргах цэгүүд */}
                          <div className="animate-sparkle-1 absolute top-1/4 left-1/5">
                            •
                          </div>
                          <div className="animate-sparkle-2 absolute top-1/3 right-1/5">
                            •
                          </div>
                          <div className="animate-sparkle-3 absolute top-1/2 left-1/6">
                            •
                          </div>
                          <div className="animate-sparkle-4 absolute top-2/3 right-1/6">
                            •
                          </div>
                          <div className="animate-sparkle-5 absolute top-3/4 left-1/3">
                            •
                          </div>
                        </div>
                      )}

                      <div className="text-6xl sm:text-8xl mb-4 animate-scale-pulse">
                        🎉
                      </div>
                      <div className="bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-2xl p-4 sm:p-6 mb-4">
                        <h3 className="text-xl sm:text-2xl font-bold mb-2">
                          Баярлалаа! 🙏
                        </h3>
                        <p className="text-sm sm:text-base leading-relaxed">
                          Урилгыг хүлээн авсанд баярлаж байна! 20:00 цагт
                          уулзацгаая хайрт минь! 🎬✨
                        </p>
                      </div>

                      <div className="flex items-center justify-center space-x-2 text-green-600">
                        <span className="animate-rotate-slow">⭐</span>
                        <span className="font-medium">
                          Гайхалтай өдөр болно!
                        </span>
                        <span className="animate-rotate-slow">⭐</span>
                      </div>
                    </div>
                  ) : (
                    <div className={`${isAnimating ? "animate-fade-in" : ""}`}>
                      <div className="text-4xl sm:text-6xl mb-4">😔</div>
                      <div className="bg-gradient-to-r from-orange-400 to-amber-400 text-white rounded-2xl p-4 sm:p-6 mb-4">
                        <h3 className="text-xl sm:text-2xl font-bold mb-2">
                          Харамсаж байна... 😢
                        </h3>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Custom Animations */}
      <style jsx>{`
        @keyframes fade-in {
          0% {
            opacity: 0;
            transform: translateY(20px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes scale-in {
          0% {
            transform: scale(0.8);
            opacity: 0;
          }
          50% {
            transform: scale(1.05);
          }
          100% {
            transform: scale(1);
            opacity: 1;
          }
        }

        @keyframes scale-pulse {
          0%,
          100% {
            transform: scale(1);
          }
          50% {
            transform: scale(1.1);
          }
        }

        @keyframes rotate-slow {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }

        @keyframes gift-explosion {
          0% {
            transform: scale(0.8);
          }
          50% {
            transform: scale(1.1);
          }
          100% {
            transform: scale(1);
          }
        }

        /* Бэлгийн цацралт анимацууд */
        @keyframes confetti-1 {
          0% {
            transform: translateY(0px) translateX(0px) rotate(0deg);
            opacity: 1;
          }
          100% {
            transform: translateY(200px) translateX(-50px) rotate(720deg);
            opacity: 0;
          }
        }

        @keyframes confetti-2 {
          0% {
            transform: translateY(0px) translateX(0px) rotate(0deg);
            opacity: 1;
          }
          100% {
            transform: translateY(180px) translateX(40px) rotate(-600deg);
            opacity: 0;
          }
        }

        @keyframes confetti-3 {
          0% {
            transform: translateY(0px) translateX(0px) rotate(0deg);
            opacity: 1;
          }
          100% {
            transform: translateY(220px) translateX(-30px) rotate(540deg);
            opacity: 0;
          }
        }

        @keyframes confetti-4 {
          0% {
            transform: translateY(0px) translateX(0px) rotate(0deg);
            opacity: 1;
          }
          100% {
            transform: translateY(160px) translateX(60px) rotate(-720deg);
            opacity: 0;
          }
        }

        @keyframes confetti-5 {
          0% {
            transform: translateY(0px) translateX(0px) rotate(0deg);
            opacity: 1;
          }
          100% {
            transform: translateY(240px) translateX(0px) rotate(900deg);
            opacity: 0;
          }
        }

        @keyframes confetti-6 {
          0% {
            transform: translateY(0px) translateX(0px) rotate(0deg);
            opacity: 1;
          }
          100% {
            transform: translateY(190px) translateX(-80px) rotate(-540deg);
            opacity: 0;
          }
        }

        @keyframes confetti-7 {
          0% {
            transform: translateY(0px) translateX(0px) rotate(0deg);
            opacity: 1;
          }
          100% {
            transform: translateY(170px) translateX(70px) rotate(630deg);
            opacity: 0;
          }
        }

        @keyframes confetti-8 {
          0% {
            transform: translateY(0px) translateX(0px) rotate(0deg);
            opacity: 1;
          }
          100% {
            transform: translateY(210px) translateX(-40px) rotate(-450deg);
            opacity: 0;
          }
        }

        @keyframes confetti-9 {
          0% {
            transform: translateY(0px) translateX(0px) rotate(0deg);
            opacity: 1;
          }
          100% {
            transform: translateY(185px) translateX(50px) rotate(810deg);
            opacity: 0;
          }
        }

        @keyframes confetti-10 {
          0% {
            transform: translateY(0px) translateX(0px) rotate(0deg);
            opacity: 1;
          }
          100% {
            transform: translateY(200px) translateX(-60px) rotate(-360deg);
            opacity: 0;
          }
        }

        /* Цацаргах цэгүүдийн анимац */
        @keyframes sparkle-1 {
          0% {
            transform: scale(0) translate(0, 0);
            opacity: 1;
          }
          50% {
            transform: scale(1.5) translate(-20px, -30px);
            opacity: 0.8;
          }
          100% {
            transform: scale(0) translate(-40px, -60px);
            opacity: 0;
          }
        }

        @keyframes sparkle-2 {
          0% {
            transform: scale(0) translate(0, 0);
            opacity: 1;
          }
          50% {
            transform: scale(1.5) translate(30px, -25px);
            opacity: 0.8;
          }
          100% {
            transform: scale(0) translate(60px, -50px);
            opacity: 0;
          }
        }

        @keyframes sparkle-3 {
          0% {
            transform: scale(0) translate(0, 0);
            opacity: 1;
          }
          50% {
            transform: scale(1.5) translate(-35px, -20px);
            opacity: 0.8;
          }
          100% {
            transform: scale(0) translate(-70px, -40px);
            opacity: 0;
          }
        }

        @keyframes sparkle-4 {
          0% {
            transform: scale(0) translate(0, 0);
            opacity: 1;
          }
          50% {
            transform: scale(1.5) translate(25px, -35px);
            opacity: 0.8;
          }
          100% {
            transform: scale(0) translate(50px, -70px);
            opacity: 0;
          }
        }

        @keyframes sparkle-5 {
          0% {
            transform: scale(0) translate(0, 0);
            opacity: 1;
          }
          50% {
            transform: scale(1.5) translate(-15px, -40px);
            opacity: 0.8;
          }
          100% {
            transform: scale(0) translate(-30px, -80px);
            opacity: 0;
          }
        }

        .animate-fade-in {
          animation: fade-in 1s ease-out;
        }

        .animate-scale-in {
          animation: scale-in 0.7s ease-out;
        }

        .animate-scale-pulse {
          animation: scale-pulse 2s ease-in-out infinite;
        }

        .animate-rotate-slow {
          animation: rotate-slow 3s linear infinite;
        }

        .animate-gift-explosion {
          animation: gift-explosion 0.8s ease-out;
        }

        .animate-confetti-1 {
          animation: confetti-1 2s ease-out forwards;
        }
        .animate-confetti-2 {
          animation: confetti-2 2.2s ease-out forwards;
        }
        .animate-confetti-3 {
          animation: confetti-3 1.8s ease-out forwards;
        }
        .animate-confetti-4 {
          animation: confetti-4 2.1s ease-out forwards;
        }
        .animate-confetti-5 {
          animation: confetti-5 1.9s ease-out forwards;
        }
        .animate-confetti-6 {
          animation: confetti-6 2.3s ease-out forwards;
        }
        .animate-confetti-7 {
          animation: confetti-7 2s ease-out forwards;
        }
        .animate-confetti-8 {
          animation: confetti-8 1.7s ease-out forwards;
        }
        .animate-confetti-9 {
          animation: confetti-9 2.2s ease-out forwards;
        }
        .animate-confetti-10 {
          animation: confetti-10 1.8s ease-out forwards;
        }

        .animate-sparkle-1 {
          animation: sparkle-1 1.5s ease-out forwards;
        }
        .animate-sparkle-2 {
          animation: sparkle-2 1.3s ease-out forwards;
        }
        .animate-sparkle-3 {
          animation: sparkle-3 1.7s ease-out forwards;
        }
        .animate-sparkle-4 {
          animation: sparkle-4 1.4s ease-out forwards;
        }
        .animate-sparkle-5 {
          animation: sparkle-5 1.6s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default Home;
