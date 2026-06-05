
import {useState} from 'react';
import {Box,Card,CardContent,Typography,TextField,Button} from '@mui/material';
import {supabase} from '../services/supabase';
import {useNavigate} from 'react-router-dom';

export default function Login(){
const [email,setEmail]=useState('');
const [password,setPassword]=useState('');
const nav=useNavigate();

const login=async()=>{
 const {error}=await supabase.auth.signInWithPassword({email,password});
 if(!error) nav('/dashboard');
};

return <Box sx={{display:'flex',justifyContent:'center',alignItems:'center',height:'100vh'}}>
<Card sx={{width:400}}><CardContent>
<Typography variant='h4'>Login</Typography>
<TextField fullWidth margin='normal' label='Email' onChange={e=>setEmail(e.target.value)}/>
<TextField fullWidth margin='normal' label='Password' type='password' onChange={e=>setPassword(e.target.value)}/>
<Button fullWidth variant='contained' onClick={login}>Login</Button>
<Button fullWidth sx={{mt:1}} onClick={()=>nav('/signup')}>Signup</Button>
</CardContent></Card></Box>
}
