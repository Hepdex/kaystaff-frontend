import { useEffect } from "react";

export default function TitleUpdater (title) {
    useEffect(() => {
        document.title = title;
    }, [])
}


