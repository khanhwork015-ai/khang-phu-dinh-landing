import { Build } from "./Build";
import { company, services } from "./data";
import { Contact } from "./Contact";
import { Footer } from "./Footer";
import { Header } from "./Header";
import { Lights } from "./Lights";
import { Rooms } from "./Rooms";
import { Stage } from "./Stage";
import { Works } from "./Works";

const Phone = () => <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path fill="currentColor" d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.2.4 2.4.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.500c.6 0 1 .4 1 1 0 1.200.2 2.400.6 3.600.1.3 0 .7-.2 1z" /></svg>;
const Chat = () => <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path fill="currentColor" d="M12 3C6.500 3 2 6.800 2 11.500c0 2.600 1.400 4.900 3.500 6.400L5 21.500l4-2c1 .2 2 .4 3 .4 5.500 0 10-3.800 10-8.400S17.500 3 12 3z" /></svg>;

export default function Page() {
  return (
    <>
      <a className="skip" href="#xem-nha">Bỏ qua phần mở đầu</a>
      <Header />

      <main>
        <Stage />
        <Rooms />
        <Lights />
        <Build />

        <section className="services" id="dich-vu">
          <div className="wrap split">
            <h2>Một đội lo trọn ngôi nhà</h2>
            <dl>
              {services.map((s) => <div key={s.name}><dt>{s.name}</dt><dd>{s.text}</dd></div>)}
            </dl>
          </div>
        </section>

        <Works />

        <section className="contact" id="tu-van">
          <div className="wrap split">
            <div>
              <h2>Kể cho chúng tôi về ngôi nhà bạn muốn</h2>
              <p>Gọi trực tiếp là nhanh nhất. Nếu chưa tiện nói chuyện, bạn điền vài dòng, chúng tôi sẽ liên hệ lại.</p>
              <a className="bigphone" href={`tel:${company.phone}`}>{company.phoneText}</a>
              <p className="addr">{company.address}<br /><a href={`mailto:${company.email}`}>{company.email}</a><br /><a href={company.facebook} target="_blank" rel="noopener noreferrer">Fanpage Khang Phú Dinh</a></p>
            </div>
            <Contact />
          </div>
        </section>
      </main>

      <Footer />

      <div className="call">
        <a href={`tel:${company.phone}`}><Phone />Gọi tư vấn</a>
        <a href={company.zalo} target="_blank" rel="noopener noreferrer"><Chat />Zalo</a>
      </div>
    </>
  );
}
