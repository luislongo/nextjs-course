export class Product {
    postedAt: Date;

    constructor(
        public readonly id: string,
        public readonly name: string,
        public readonly description: string,
        public readonly price: number,
        public readonly imageUrl: string,
        public readonly sku: string,
        public readonly tags: string[],
        public _postedAt: string
    ) {
        this.postedAt = new Date(_postedAt);
    }

}