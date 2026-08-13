import { motion } from 'framer-motion';
import { Calendar, MapPin, Ticket, Smile } from 'lucide-react';

const details = [
  { icon: Calendar, title: 'DATES', desc: '28 – 31 October 2026', color: '#DFFF00' },
  { icon: MapPin, title: 'LOCATION', desc: 'Goa, India', color: '#FF1678' },
  { icon: Ticket, title: 'BUILDER PASS', desc: 'One Pass · All Access', color: '#18E8FF' },
  { icon: Smile, title: 'GOOD VIBES', desc: '100% Guaranteed', color: '#FF8A25' },
];

export default function EventDetails() {
  return (
    <section className="relative py-8 md:py-12 lg:hidden">
      <div className="section-container">
        <h3 className="font-display text-lg tracking-wider text-[#F7F7F0] mb-4 flex items-center gap-2">
          <span className="w-6 h-px bg-hh-card-border-bright" />
          EVENT DETAILS
        </h3>
        <div className="space-y-2">
          {details.map((detail, i) => (
            <motion.div
              key={detail.title}
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
              className="card-glow flex items-center gap-4 p-4"
            >
              <div className="w-9 h-9 rounded-lg bg-hh-card border border-hh-card-border flex items-center justify-center shrink-0">
                <detail.icon size={18} style={{ color: detail.color }} />
              </div>
              <div className="flex-1">
                <h4 className="text-xs font-display tracking-[0.12em] text-[#F7F7F0]">{detail.title}</h4>
                <p className="text-[11px] font-body text-hh-muted">{detail.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
