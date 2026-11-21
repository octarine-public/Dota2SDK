// AUTO-GENERATED - do not edit.
/**
 * An item lying on the ground, which `Unit.PickupItem` picks up. When the server names the item
 * it holds, that item's `LastDroppedTime` takes the current time.
 */
declare class PhysicalItem extends Entity {
	/** The item that lies here; `undefined` while its entity is not on this client. */
	public get Item(): Nullable<Item>
	/** A fixed 64, whatever the model. */
	public get RingRadius(): number
	public toString(): string
}
