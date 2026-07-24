type CardProps = {
  name: string;
  logo: string;
  amount: string;
  term: string;
  rate: string;
  approval: string;
  link: string;
};

export default function Card({
  name,
  logo,
  amount,
  term,
  rate,
  approval,
  link,
}: CardProps) {
  return (
    <div className="rounded-2xl bg-white p-6 shadow-md transition hover:shadow-xl">
      <div className="flex justify-center">
        <img
          src={logo}
          alt={name}
          className="h-16 object-contain"
        />
      </div>

      <h2 className="mt-5 text-center text-2xl font-bold">
        {name}
      </h2>

      <div className="mt-6 space-y-2 text-sm">

        <div className="flex justify-between">
          <span>Сумма</span>
          <span className="font-semibold">{amount}</span>
        </div>

        <div className="flex justify-between">
          <span>Срок</span>
          <span className="font-semibold">{term}</span>
        </div>

        <div className="flex justify-between">
          <span>Ставка</span>
          <span className="font-semibold">{rate}</span>
        </div>

        <div className="flex justify-between">
          <span>Одобрение</span>
          <span className="font-semibold">{approval}</span>
        </div>

      </div>

      <a
        href={link}
        className="mt-6 block rounded-xl bg-blue-700 py-3 text-center font-semibold text-white transition hover:bg-blue-800"
      >
        Получить деньги
      </a>
    </div>
  );
}