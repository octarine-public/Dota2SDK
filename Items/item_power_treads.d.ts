// AUTO-GENERATED - do not edit.
declare class item_power_treads extends Item {
	/** The attribute the treads give now, as the server sends it; strength until it does. */
	public ActiveAttribute: PowerTreadsAttribute
	public get TexturePath(): string
	/**
	 * Orders its owner to use the treads as many times as it takes to give `target`, each use
	 * stepping strength, intelligence, agility and back to strength; `queue` queues the orders.
	 * Nothing when they give it already or there is no owner.
	 */
	public SwitchAttribute(target: PowerTreadsAttribute, queue: boolean): void
}
