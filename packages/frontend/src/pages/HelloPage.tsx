import { useHello } from '../hooks/useHello';

export default function HelloPage() {
  const { data, isLoading, error } = useHello();

  if (isLoading) {
    return <h1>Loading...</h1>;
  }

  if (error) {
    return <h1>Error: {error.message}</h1>;
  }

  return (
    <div>
      <h1>{data?.message}</h1>
      <p>Timestamp: {data?.timestamp}</p>
    </div>
  );
}
