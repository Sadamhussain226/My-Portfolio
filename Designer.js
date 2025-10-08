document.addEventListener("DOMContentLoaded", () => {
  const cards = document.querySelectorAll(".project_card");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            entry.target.classList.add("animates");
          }, 200 * i);
        } else {
          entry.target.classList.remove("animates");
        }
      });
    },
    {
      threshold: 0.2,
    }
  );

  cards.forEach((card) => observer.observe(card));
});

document.addEventListener("DOMContentLoaded", () => {
  const originalBody = "#b5cbd6";
  const newBody = "#d6aacbff";

  const originalCard = "#d0e3ed";
  const newCard = "#efc5e5ff";

  const originalContact = "#b3c5ceff"; 
  const newContact = "#c9a4bfff";

  let isOriginal = true;

  setInterval(() => {
    document.body.style.backgroundColor = isOriginal ? newBody : originalBody;

    document.querySelectorAll(".project_card").forEach((card) => {
      card.style.backgroundColor = isOriginal ? newCard : originalCard;
    });

    document.querySelectorAll(".contact-infos").forEach((contact) => {
      contact.style.backgroundColor = isOriginal ? newContact : originalContact;
    });

    isOriginal = !isOriginal;
  }, 3000);
});
