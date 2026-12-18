import { UUID } from "crypto";
import { Button } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

interface ButtonProps {
    id: number | UUID | string;
    page: string,
    text: string,
    navigation: string,
    color: string,
    onClick?: (() => void) | null;
}

const ButtonComponent = ({ id, page, text, navigation, color, onClick = null }: ButtonProps) => {
    const navigate = useNavigate();

    var complement = "/" + page + "/" + navigation;

    if (id) {
        complement = complement + "/" + id;
    }

    const handleClick = () => {
        navigate(complement);
        onClick?.();
    }

    return (
        <Button
            variant={color}
            onClick={handleClick}>
            {text}
        </Button>
    );
}

export default ButtonComponent;