import { motion } from "framer-motion";
import { clients } from "@/data/site";

const ClientsSection = () => {
  return (
    <section className="py-20 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent" />

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <p className="text-sm text-muted-foreground mb-8">
            Trusted by innovative companies
          </p>
          <div className="flex flex-wrap justify-center items-center gap-4 md:gap-6">
            {clients.map((client) => {
              const tile = (
                <span
                  className="flex items-center justify-center h-20 w-32 md:w-36 p-3 rounded-xl bg-white/90 grayscale opacity-70 hover:grayscale-0 hover:opacity-100 transition-all duration-300"
                  title={client.name}
                >
                  {client.logo ? (
                    <img src={client.logo} alt={client.name} loading="lazy" className="max-h-full max-w-full object-contain" />
                  ) : (
                    <span className="text-sm font-bold text-neutral-700 capitalize">{client.name}</span>
                  )}
                </span>
              );
              return client.website ? (
                <a key={client.name} href={client.website} target="_blank" rel="noopener noreferrer">
                  {tile}
                </a>
              ) : (
                <span key={client.name}>{tile}</span>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ClientsSection;
