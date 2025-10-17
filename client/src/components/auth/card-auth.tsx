import { Button } from "../ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../ui/card";

interface ICardAuth {
  title: string;
  description: string;
  link: {
    label: string;
    href: string;
  };
  children: React.ReactNode;
}

function CardAuth({ title, description, link, children }: ICardAuth) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent className="text-left">{children}</CardContent>
      <CardFooter>
        <Button className="w-full text-sm" variant="link" size="sm">
          <a href={link.href}>{link.label}</a>
        </Button>
      </CardFooter>
    </Card>
  );
}

export default CardAuth;
