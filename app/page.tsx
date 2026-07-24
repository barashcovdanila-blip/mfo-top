import Card from "@/components/Card";
import { mfo } from "@/data/mfo";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-100 py-10">
      <div className="mx-auto max-w-7xl px-6">

        <h1 className="text-center text-5xl font-extrabold text-slate-900">
          ТОП 20 МФО прямо сейчас!
        </h1>

        <p className="mt-4 text-center text-lg text-slate-600">
          Сравните предложения и получите деньги уже сегодня
        </p>

        <div className="mt-12">
          <p className="text-lg font-semibold text-slate-700">
            Доступно МФО: 20
          </p>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">

          {mfo.map((item) => (
            <Card
              key={item.id}
              name={item.name}
              logo={item.logo}
              amount={item.amount}
              term={item.term}
              rate={item.rate}
              approval={item.approval}
              link={item.link}
            />
          ))}

        </div>

      </div>
    </main>
  );
}