export default function Map(){
  return (
    <div className="h-64 w-full overflow-hidden rounded-xl border border-white/10">
      <iframe
        className="h-full w-full"
        src="https://maps.google.com/maps?q=Chennai&t=&z=11&ie=UTF8&iwloc=&output=embed"
        loading="lazy"
      />
    </div>
  );
}
