export const emailAddress = "dhivakarp305@gmail.com";
export const emailComposeUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(emailAddress)}`;

export const phoneNumber = "+918940450960";
export const phoneDisplayNumber = "+91 8940450960";
export const phoneCallUrl = `tel:${phoneNumber}`;

export const socialUrls = {
  github: "https://github.com/dhivakarperumal",
  linkedin: "https://www.linkedin.com/in/dhivakar-perumal/",
  instagram: "https://www.instagram.com/dhivakar.p58?lqvp=MWNoeXo1MnQ3aWh2cA==",
  whatsapp: "https://wa.me/918940450960",
  facebook: "https://www.facebook.com/fkdidf",
};

export const whatsappUrl = (message) =>
  message
    ? `${socialUrls.whatsapp}?text=${encodeURIComponent(message)}`
    : socialUrls.whatsapp;

export const contactAddress =
  "122 Sollaikkolaimedu, Asanambattu Road, Nayakkaneri Post, Ambur Tk, Tirupathur Dist 635802";

export const mapsUrl = (address = contactAddress) =>
  `https://maps.google.com/?q=${encodeURIComponent(address)}`;
