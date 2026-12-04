{!nameErr ? (
                  <>
                    <div className="mb-3">
                      <label className="form-label">
                        Imię i nazwisko
                      </label>
                      <input
                        type="text"
                        className="form-control"
                        placeholder="Jan Kowalski"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                      />
                    </div>
                  </>
                ) : (
                  <>
                    <div className="mb-3">
                      <label className="form-label">
                        Imię i nazwisko
                      </label>
                      <input
                        type="text"
                        className="form-control is-invalid"
                        placeholder="Jan Kowalski"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                      />
                    </div>
                    <div className="invalid-feedback">
                      Podaj poprawne imię i nazwisko.
                    </div>
                  </>
                  )}

                  {!emailErr ? (
                  <>
                    <label className="form-label">
                      Adres e-mail
                    </label>
                    <input
                      type="text"
                      className="form-control is-invalid"
                      placeholder="kowalski@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                  </>
                ) : (
                  <>
                    <label className="form-label">
                      Adres e-mail
                    </label>
                    <input
                      type="text"
                      className="form-control is-invalid"
                      placeholder="kowalski@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                  
                    <div className="invalid-feedback">
                      Podaj poprawny adres e-mail.
                    </div>
                  </>
                  )}
                  
                
                  
                  {!pnumberErr ? (
                  <>
                    <label className="form-label">
                      Numer telefonu
                    </label>
                    <input
                      type="text"
                      className="form-control is-invalid"
                      placeholder="502827283"
                      value={pnumber}
                      onChange={(e) => setPnumber(e.target.value)}
                    />
                  </>
                ) : (
                  <>
                    <label className="form-label">
                      Numer telefonu
                    </label>
                    <input
                      type="text"
                      className="form-control is-invalid"
                      placeholder="502827283"
                      value={pnumber}
                      onChange={(e) => setPnumber(e.target.value)}
                    />
                    <div className="invalid-feedback">
                      Podaj poprawny numer telefonu.
                    </div>
                  </>
                  )}
                  
                  

                  {!ticketErr ? (
                    <>
                      <label className="form-label">
                        Rodzaj biletu
                      </label>
                      <select
                        id="bilet"
                        className="form-control"
                        value={ticket}
                        onCh