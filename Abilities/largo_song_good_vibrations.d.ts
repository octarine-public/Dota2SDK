// AUTO-GENERATED - do not edit.
/**
 * Good Vibrations: strummed on the beat of Amphibian Rhapsody (`largo_amphibian_rhapsody.OnBeatAt`),
 * a burst of healing for Largo and his allies round him.
 */
declare class largo_song_good_vibrations extends largo_song_extends implements IHealthRestore<Unit> {
	public get RestoresAlly(): boolean
	public get RestoresSelf(): boolean
	public get InstantRestore(): boolean
	public IsHealthRestore(): this is IHealthRestore<Unit>
	/** The burst's healing: `heal_burst`. */
	public GetHealthRestore(_target: Unit): number
}
