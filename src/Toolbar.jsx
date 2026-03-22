import AlertButton from "./AlertButton";

function Toolbar() {
  return (
    <div>
      <AlertButton message="Playing the movie!">Play</AlertButton>
      <AlertButton message="Uploading the file!">Upload</AlertButton>
      <AlertButton message="Deleting the item!">Delete</AlertButton>
    </div>
  );
}

export default Toolbar;
