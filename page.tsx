export default function Page() {
  // Mets false pour simuler PC éteint / contenu indisponible
  const isOnline = true;

  const data = {
    market: "NASDAQ",
    session: "15:30 - 22:00",
    signal: "BUY", // BUY ou SELL
    connected: 7,
  };

  return (
    <main className="screen">
      <section className="card">
        <div className="topbar">
          <div>
            <p className="mini">LIVE MOBILE</p>
            <h1>NASDAQ</h1>
          </div>
          <div
            className={`dot ${isOnline ? "online" : "offline"}`}
            title={isOnline ? "En ligne" : "Hors ligne"}
          />
        </div>

        {isOnline ? (
          <div className="content">
            <div className="box">
              <p className="label">Marché</p>
              <p className="value">{data.market}</p>
            </div>

            <div className="box">
              <p className="label">Tranche horaire</p>
              <p className="value">{data.session}</p>
            </div>

            <div className={`box signal ${data.signal === "BUY" ? "buy" : "sell"}`}>
              <p className="label">Signal</p>
              <p className="signalText">{data.signal}</p>
            </div>

            <div className="grid2">
              <div className="box">
                <p className="label">Connectés</p>
                <p className="value big">{data.connected}</p>
              </div>

              <div className="box">
                <p className="label">État</p>
                <p className="value">Live</p>
              </div>
            </div>
          </div>
        ) : (
          <div className="offlineBox">
            <p className="offlineTitle">Bienvenue sur la page perso de Jérôme</p>
            <p className="offlineText">
              Contenu indisponible actuellement. À plus tard.
            </p>
          </div>
        )}
      </section>
    </main>
  );
}