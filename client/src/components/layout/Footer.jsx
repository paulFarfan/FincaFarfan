function Footer() {
  return (
    <footer className="bg-slate-900 text-white mt-20">
      <div className="max-w-6xl mx-auto px-6 py-10 text-center">
        <h3 className="text-lg font-semibold">Finca Farfán</h3>

        <p className="text-slate-400 mt-2">
          Turismo rural y experiencias en la naturaleza
        </p>

        <p className="text-sm text-slate-500 mt-6">
          © {new Date().getFullYear()} Finca Farfán
        </p>
      </div>
    </footer>
  );
}

export default Footer;
