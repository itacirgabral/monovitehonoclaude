import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { usePostDemo } from '../hooks/usePostDemo';

export default function FormPage() {
  const [inputValue, setInputValue] = useState('');
  const navigate = useNavigate();
  const mutation = usePostDemo();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      await mutation.mutateAsync(inputValue);
      // Redirect to /hello on success
      navigate('/hello');
    } catch (error) {
      console.error('Submission failed:', error);
    }
  };

  return (
    <div>
      <h1>Form Page</h1>
      <form onSubmit={handleSubmit}>
        <div>
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Enter some text"
            disabled={mutation.isPending}
          />
        </div>
        <button type="submit" disabled={mutation.isPending || !inputValue}>
          {mutation.isPending ? 'Submitting...' : 'Submit'}
        </button>
        {mutation.isError && (
          <p style={{ color: 'red' }}>Error: {mutation.error.message}</p>
        )}
      </form>
    </div>
  );
}
