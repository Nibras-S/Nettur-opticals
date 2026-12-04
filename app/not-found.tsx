import { Eyebrow, Button } from "@/components/shared/ui";
export default function NotFound() {
  return (
    <section className="wrap not-found">
      <Eyebrow>A DIFFERENT PERSPECTIVE</Eyebrow>
      <h1>
        This page is
        <br />
        <em>out of sight.</em>
      </h1>
      <p>Let’s get you back to something worth seeing.</p>
      <div className="button-row">
        <Button href="/">Back to home</Button>
        <Button href="/collections" outline>
          Explore collections
        </Button>
      </div>
    </section>
  );
}
