"use client";

// ! BATAS
import {
  startTransition,
  useActionState,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { motion, AnimatePresence } from "framer-motion";
import { createNovelAction } from "./createRepository";
import { Button } from "@/components/ui/button";
import {
  Cat,
  Dog,
  Fish,
  InfoIcon,
  PlusIcon,
  Rabbit,
  Send,
  Turtle,
} from "lucide-react";
import Label from "../form/Label";
import Input from "../form/input/InputField";
import Alert from "../ui/alert/Alert";
import ErrorList from "../errors/ErrorList";
import { useRepositorys } from "@/src/context/RepositoryContext";
import Constant from "@/src/constants";
import { Session } from "next-auth";
import { GenreResponse, MainGenres } from "@/src/lib/dtos/novel-dto";
import { MultiSelect } from "@/components/ui/multi-select";

import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogClose,
} from "@/components/ui/dialog";
import { TransitionIcon } from "../atoms/TransitionIcon";
import { toast } from "sonner";
const frameworksList = [
  { value: "react", label: "React", icon: Turtle },
  { value: "angular", label: "Angular", icon: Cat },
  { value: "vue", label: "Vue", icon: Dog },
  { value: "svelte", label: "Svelte", icon: Rabbit },
  { value: "ember", label: "Ember", icon: Fish },
];

// Type definitions
interface Country {
  code: string;
  language: string;
  label: string;
}

interface FormState {
  error?: string;
  success?: string;
  data?: {
    novel_id: number;
    title: string;
    pen_name: string;
    country_code: string;
  };
  errors?: Array<{ field: string; message: string }>;
}

const initialCountries = [
  { code: "en", language: "English", label: "United States (English)" },
  { code: "id", language: "Indonesian", label: "Indonesia (Indonesian)" },
];

const mapCountriesToSelectOptions = (countries: typeof initialCountries) =>
  countries.map((c) => ({ value: `${c.code}|${c.language}`, label: c.label }));
const countryOptions = mapCountriesToSelectOptions(initialCountries);

export default function CreateNovelForm({
  genres,
  data,
  mainGenres,
}: {
  genres: GenreResponse[];
  data: Session;
  mainGenres: MainGenres[];
}) {
  const [state, formAction, isPending] = useActionState(createNovelAction, {});
  const formRef = useRef<HTMLFormElement>(null);
  const [genresSelected, setGenresSelected] = useState<string[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [showStatusInfo, setShowStatusInfo] = useState(false);
  const { addRepository } = useRepositorys();

  const handleSubmit = useCallback(
    async (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault();

      if (!formRef.current) return;

      const formData = new FormData(formRef.current);

      const countryData = formData.get("country") as string;
      const mainGenre = formData.get("main_genre") as string;
      const [country_code] = countryData.split("|");

      if (!mainGenre) {
        toast.error(`Please select a main genre.`);
        return;
      }
      const invalidGenre = genresSelected.find((genreId) => {
        const genre = genres.find((g) => g.genre_id === Number(genreId));

        return !genre || genre.country_code !== country_code.toLowerCase();
      });

      const isInvalidMainGenre =
        mainGenres.find(
          (mainGenre) => mainGenre.main_genre_id === Number(mainGenre)
        )?.country_code === country_code.toLowerCase();

      if (invalidGenre || isInvalidMainGenre) {
        toast.error(
          `One or more selected ${invalidGenre ? "genres" : "main genres"} are invalid because they don't match the selected country.`
        );
        return;
      }

      genresSelected.forEach((genre) => {
        formData.append("genres", genre);
      });

      startTransition(() => {
        formAction(formData);
      });
    },
    [formAction, genresSelected]
  );

  const toggleModal = useCallback(() => setIsOpen((prev) => !prev), []);
  const toggleStatusInfo = useCallback(
    () => setShowStatusInfo((prev) => !prev),
    []
  );

  useEffect(() => {
    if (state.success && state.data && formRef.current) {
      const formData = new FormData(formRef.current);
      const status =
        (formData.get("novel_status") as "ongoing" | "completed") || "ongoing";
      addRepository({
        novel_id: state.data.novel_id,
        title: state.data.title,
        pen_name: state.data.pen_name,
        country_code: state.data.country_code,
        created_at: new Date().toISOString(),
        total_chapters: 0,
        total_words: 0,
        description: "",
        status,
        rate_age: 0,
        gender_target: "",
        is_collaborative: false,
        submission_status: "none",
        is_published_to_app: false,
        total_views: 0,
        total_purchases: 0,
        source_creator_id: data?.user.user_id!,
        source_team_id: 0,
        audio_synopsis: "",
        genres: [],
        source_main_genre_id: state.data.source_main_genre_id,
        total_comments: 0,
      });

      setIsOpen(false);
      setShowStatusInfo(true);
    } else if (state.error) {
      setShowStatusInfo(true);
      toast.error(
        "Whoops,Created failed please see the rules below on the top Dialog"
      );
    }
  }, [state, addRepository, data]);

  const titleHint = useMemo(
    () =>
      state.error?.includes("Title")
        ? state.error
        : "Enter a captivating title for your novel",
    [state.error]
  );

  const statusOptions = useMemo(
    () => [
      { label: "Ongoing", value: "ongoing" },
      { label: "Completed", value: "completed" },
    ],
    []
  );

  const genderTargetOptions = useMemo(
    () => [
      { label: "Male", value: "male" },
      { label: "Female", value: "female" },
      { label: "Neutral / All Genders", value: "neutral" },
    ],
    []
  );
  const stateMessages = useMemo(() => {
    if (!state.error && !state.success) return null;

    return (
      <AnimatePresence>
        {state.error && (
          <ErrorList
            error={state.error}
            errors={state.errors || null}
            onDismiss={toggleModal}
          />
        )}
        {state.success && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="mt-4 text-green-500 bg-green-50 p-3 rounded-md"
          >
            {state.success}
          </motion.p>
        )}
      </AnimatePresence>
    );
  }, [state.error, state.success]);

  const groupedMainGenres = useMemo(() => {
    return Object.groupBy(mainGenres, (item) => item.country_code);
  }, []);
  // console.log("🚀 ~ groupedMainGenres ~ groupedMainGenres:", groupedMainGenres);
  return (
    <>
      <Button
        size="sm"
        onClick={toggleModal}
        // className="shrink-0 bg-blue-600 hover:bg-blue-700 text-white transition-colors duration-200"
      >
        <PlusIcon />
        Create New Project
      </Button>

      <Dialog open={isOpen} onOpenChange={toggleModal}>
        <DialogContent className="max-w-[700px] max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Create New Project</DialogTitle>
            <DialogDescription>
              Start your next masterpiece by setting up a new novel project.
            </DialogDescription>
          </DialogHeader>

          <form
            ref={formRef}
            onSubmit={handleSubmit}
            className="flex flex-col space-y-6"
          >
            {stateMessages}

            <section>
              <Label htmlFor="title">Novel Title</Label>
              <Input
                id="title"
                name="title"
                type="text"
                placeholder="Enter your novel title"
                aria-invalid={state.error?.includes("Title") ? "true" : "false"}
                aria-describedby="title-hint"
              />
              <p id="title-hint" className="text-sm text-muted-foreground mt-1">
                {titleHint}
              </p>
            </section>

            <section>
              <Label htmlFor="pen_name">Pen Name</Label>
              <Input
                id="pen_name"
                name="pen_name"
                type="text"
                defaultValue={data?.user.display_name}
                placeholder="Enter your pen name"
                aria-invalid={
                  state.error?.includes("Pen Name") ? "true" : "false"
                }
                aria-describedby="pen-name-hint"
              />
              <p
                id="pen-name-hint"
                className="text-sm text-muted-foreground mt-1"
              >
                Choose a unique pen name for your authorship (Optional)
              </p>
            </section>

            <section>
              <Label>
                Select Language
                <span className="ml-2 text-sm text-muted-foreground">
                  (Required, cannot be changed later)
                </span>
              </Label>
              <Select name="country">
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Select language" />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    <SelectLabel>Languages</SelectLabel>
                    {countryOptions.map((option) => (
                      <SelectItem key={option.value} value={option.value}>
                        {option.label}
                      </SelectItem>
                    ))}
                  </SelectGroup>
                </SelectContent>
              </Select>
            </section>

            <section>
              <div className="flex items-center gap-2">
                <Label>Novel Status</Label>
                <button
                  type="button"
                  onClick={toggleStatusInfo}
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  <InfoIcon className="w-4 h-4" />
                </button>
              </div>
              <AnimatePresence>
                {showStatusInfo && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3 }}
                    className="my-2"
                  >
                    <Alert
                      variant="info"
                      title="Novel Status"
                      message="Ongoing: The novel is actively being updated with new chapters. Completed: The novel is finished and will not receive new chapters."
                    />
                  </motion.div>
                )}
              </AnimatePresence>
              <Select name="novel_status">
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Select status" />
                </SelectTrigger>
                <SelectContent>
                  {statusOptions.map((option) => (
                    <SelectItem key={option.value} value={option.value}>
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </section>

            <section>
              <Label>Gender Target</Label>
              <Select name="gender_target">
                <SelectTrigger className="w-full">
                  <SelectValue
                    className="w-full"
                    placeholder="Select target gender"
                  />
                </SelectTrigger>
                <SelectContent>
                  {genderTargetOptions.map((option) => (
                    <SelectItem key={option.value} value={option.value}>
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </section>

            <section>
              <Label>Main Genre</Label>
              <Select name="main_genre">
                <SelectTrigger className="w-full">
                  <SelectValue
                    className="w-full"
                    placeholder="Select main genre"
                  />
                </SelectTrigger>
                <SelectContent>
                  {groupedMainGenres &&
                    Object.entries(groupedMainGenres).map(
                      ([groupName, genres]) => (
                        <SelectGroup key={groupName}>
                          <SelectLabel>
                            {Constant.GENRES_ALIAS[
                              groupName as keyof typeof Constant.GENRES_ALIAS
                            ] ?? "Group by"}
                          </SelectLabel>
                          {genres?.map((item) => (
                            <SelectItem
                              key={item.main_genre_id}
                              value={item.main_genre_id.toString()}
                            >
                              {item.name + " (Gender: " + item.gender + ")"}
                            </SelectItem>
                          ))}
                        </SelectGroup>
                      )
                    )}
                </SelectContent>
              </Select>
            </section>
            <section>
              <Label>Select Genres</Label>

              <MultiSelect<GenreResponse>
                data={genres}
                name="genres"
                getLabel={(genre) => `${genre.name} (Gender: ${genre.gender})`}
                getValue={(genre) => String(genre.genre_id)}
                groupBy={["country_code"]}
                onValueChange={setGenresSelected}
                placeholder="Select genres"
                groupAliases={Constant.GENRES_ALIAS}
              />
            </section>

            <section>
              <Label>
                Rate Age
                <span className="ml-2 text-sm text-muted-foreground">
                  (Age must be between 0 and 30 years)
                </span>
              </Label>
              <Select name="rate_age">
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Select age rating" />
                </SelectTrigger>
                <SelectContent>
                  {Constant.RATE_AGE.map((option) => (
                    <SelectItem key={option.value} value={option.value}>
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </section>

            <DialogFooter>
              <DialogClose asChild>
                <Button variant="outline" disabled={isPending}>
                  Close
                </Button>
              </DialogClose>
              <Button type="submit" disabled={isPending}>
                <TransitionIcon isPending={isPending}>
                  <Send className="h-4 w-4" />
                </TransitionIcon>
                Create
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </>
  );
}
