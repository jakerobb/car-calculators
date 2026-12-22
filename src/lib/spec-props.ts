export type Props = {
  id: string;
  index: number;
}

export type SpecProps<Spec> = Props & {
  spec: Spec;
};

export type UpdatableSpecProps<Spec> = SpecProps<Spec> & {
  setSpec: (spec: Spec) => void;
  recompute: () => void;
};
