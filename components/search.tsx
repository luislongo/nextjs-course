
"use client"
import { ArrowRight, SearchIcon } from 'lucide-react'
import { useForm } from 'react-hook-form'
import { sans } from '../app/fonts'
import * as yup  from 'yup'
import { yupResolver } from '@hookform/resolvers/yup'
import { useRouter } from 'next/navigation'

type FormData = {
  query: string;
}
  
const schema = yup.object<FormData>().shape({
  query: yup.string().required().min(3)
})

type Props = {
  defaultValue?: string;
}

const Search = ({ defaultValue }: Props) => {
  const router = useRouter();
  const { register, handleSubmit } = useForm<FormData>(
    {
      resolver: yupResolver(schema),
      defaultValues: {
        query: defaultValue || ''
      }
    }
  );

  const onSubmit = (data: FormData) => {
    const query = data.query;
    router.push(`search?q=${query}`);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className='w-full relative max-w-xl'>
        <SearchIcon className='absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-500' />
        <input {...register('query')} type="text" placeholder="What are you looking for?" className={`${sans.className} pl-12 text-slate-900 p-2 outline-none border-slate-500  bg-white rounded-4xl w-full h-14`} />
        <button className="cursor-pointer hover:scale-105 duration-150 flex flex-center absolute right-2 h-10 w-10 top-1/2 transform -translate-y-1/2 bg-blue-600 text-white px-4 py-2 rounded-full">
            <ArrowRight size={24} className='absolute right-2' />
        </button>
    </form>
  )
}

export default Search