import express from 'express';
import userRouter from './src/modules/user/user.router.js'
const app = express();
app.use(express.json());
app.use(userRouter);
app.listen(3000, () => {
    console.log('listening on port 3000');
})