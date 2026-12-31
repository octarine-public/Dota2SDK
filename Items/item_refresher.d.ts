// AUTO-GENERATED - do not edit.
declare class item_refresher extends Item {
	/** Its cast ends the cooldowns of its bearer's abilities and items. */
	public get ResetsCooldowns(): boolean
	/**
	 * Its cast ends its bearer's channel, a Town Portal Scroll's too, though its data has it ignore
	 * channels. Only a bearer whose casts leave channels going (`Unit.CastsIgnoreChanneling`) may
	 * keep his.
	 */
	public KeepsChannel(target?: Entity | Vector3): boolean
}
