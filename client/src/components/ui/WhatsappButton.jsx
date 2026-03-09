import whatsappicon from "../../assets/icons/whatsapp.png";

function WhatsappButton() {
  return (
    <a
      href="https://wa.me/67477507874"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 bg-green-500 p-4 rounded-full shadow-lg hover:bg-green-600 transition"
    >
      <img src={whatsappicon} className="w-10 h-10" />
    </a>
  );
}

export default WhatsappButton;
