

export class PhotoService {
  static getData() {
    return [
      {
        itemImageSrc: './scott-graham-5fNmWej4tAA-unsplash.jpg',
        thumbnailImageSrc: './scott-graham-5fNmWej4tAA-unsplash.jpg',
        alt: 'Royal Enfield Classic 350 - Halcyon Green',
        title: 'Enjoy the Ride'
      },
      // {
      //   itemImageSrc: './scott-graham-5fNmWej4tAA-unsplash.jpg',
      //   thumbnailImageSrc: './scott-graham-5fNmWej4tAA-unsplash.jpg',
      //   alt: 'Royal Enfield Hunter 350 - Rebel Red',
      //   title: 'Hunter 350'
      // },
      // {
      //   itemImageSrc: './scott-graham-5fNmWej4tAA-unsplash.jpg',
      //   thumbnailImageSrc: './scott-graham-5fNmWej4tAA-unsplash.jpg',
      //   alt: 'Royal Enfield Interceptor 650 - Ventura Blue',
      //   title: 'Interceptor 650'
      // },
      
    ];
  }

  static getImages() {
    return Promise.resolve(this.getData());
  }
}
