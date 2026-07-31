import { motion } from "framer-motion";
import { Users, Check, X, Shield, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useStore } from "@/store/useStore";
import { artisans } from "@/lib/mockData";

export function AdminDashboard() {
  const { verifyArtisan } = useStore();

  const unverifiedArtisans = artisans.filter((a) => !a.verified);
  const verifiedArtisans = artisans.filter((a) => a.verified);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-3xl font-bold tracking-tight">Admin Dashboard</h1>
        <p className="mt-2 text-muted-foreground">
          Platform oversight and artisan verification
        </p>
      </motion.div>

      {/* Stats */}
      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="rounded-xl border border-border bg-card p-6"
        >
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
              <Users className="h-6 w-6 text-primary" />
            </div>
            <div>
              <div className="text-2xl font-bold">{artisans.length}</div>
              <div className="text-sm text-muted-foreground">Total Artisans</div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.2 }}
          className="rounded-xl border border-border bg-card p-6"
        >
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-green-100">
              <Shield className="h-6 w-6 text-green-800" />
            </div>
            <div>
              <div className="text-2xl font-bold">{verifiedArtisans.length}</div>
              <div className="text-sm text-muted-foreground">Verified</div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.3 }}
          className="rounded-xl border border-border bg-card p-6"
        >
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-yellow-100">
              <Clock className="h-6 w-6 text-yellow-800" />
            </div>
            <div>
              <div className="text-2xl font-bold">{unverifiedArtisans.length}</div>
              <div className="text-sm text-muted-foreground">Pending Verification</div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Verification Queue */}
      <div className="mt-8">
        <h2 className="text-xl font-semibold">Verification Queue</h2>
        <div className="mt-4 space-y-4">
          {unverifiedArtisans.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="rounded-xl border border-border bg-card p-12 text-center"
            >
              <Check className="mx-auto h-12 w-12 text-green-600" />
              <h3 className="mt-4 text-lg font-semibold">All artisans verified</h3>
              <p className="mt-2 text-muted-foreground">
                No pending verifications at this time
              </p>
            </motion.div>
          ) : (
            unverifiedArtisans.map((artisan, index) => (
              <motion.div
                key={artisan.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="rounded-xl border border-border bg-card p-6"
              >
                <div className="flex items-start gap-4">
                  <img
                    src={artisan.image}
                    alt={artisan.name}
                    className="h-16 w-16 rounded-lg object-cover"
                  />
                  <div className="flex-1">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h3 className="text-lg font-semibold">{artisan.name}</h3>
                        <p className="text-sm text-muted-foreground">
                          {artisan.category} • {artisan.location}
                        </p>
                        <p className="mt-2 text-sm text-muted-foreground">
                          {artisan.experience} years experience • {artisan.rating} rating
                        </p>
                      </div>
                      <div className="flex gap-2">
                        <Button
                          size="sm"
                          onClick={() => verifyArtisan(artisan.id, true)}
                        >
                          <Check className="mr-1 h-4 w-4" />
                          Verify
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => verifyArtisan(artisan.id, false)}
                        >
                          <X className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                    <div className="mt-3">
                      <p className="text-sm text-muted-foreground">{artisan.bio}</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}