export class Playlist {
  private readonly tracks: string[] = [];

  add(track: string): void {
    if (!this.tracks.includes(track)) {
      this.tracks.push(track);
    }
  }

  getTracks(): string[] {
    return this.tracks;
  }
}
