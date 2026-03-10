/* eslint-disable @typescript-eslint/no-explicit-any */
export class ApiResponse<T> {
	public readonly data: T;
	public meta: Record<string, any>;

	constructor(data: T) {
		this.data = data;
		this.meta = {};
	}

	public addMeta(key: string, value: any): this {
		this.meta[key] = value;
		return this;
	}
}
