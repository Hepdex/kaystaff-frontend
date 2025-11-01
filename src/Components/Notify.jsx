import { toast } from 'react-toastify';

const notify = (type, msg) => toast(msg, {
    theme: "light",
    type: type,
    position: "bottom-left",
    hideProgressBar: true,
});

export default notify;

