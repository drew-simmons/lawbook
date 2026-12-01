export class Playlist {
  private readonly tracks: string[] = [];

  add(track: string): void {
    if (!this.tracks.includes(track)) {
      this.tracks.push(track);
    }
  }

  tracksInOrder(): readonly string[] {
    return [...this.tracks];
  }
}
