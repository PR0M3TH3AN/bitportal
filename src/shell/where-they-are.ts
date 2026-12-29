/**
 * Where they are, kept for this tab by the page that keeps the screen: it opens there again after a reload, or by Back.
 *
 * Once the tab is on its way to another site, what the frame still says isn't where they are: a world too slow to wait for
 * can come up while the tab already leaves for it, and Back would lead into it again. Until the frame is sent somewhere
 * again, that is: the tab may stay after all (they answer "Stay", the address gives a download, or nothing).
 */
type Store = Pick<Storage, "getItem" | "setItem" | "removeItem">;

export function whereTheyAre(key: string, mayShow: (where: string) => Promise<boolean>, storage: () => Store = () => sessionStorage) {
  let leaving = false;
  const put = (where: string): void => {
    try {
      storage().setItem(key, where);
    } catch {
      /* it begins at the room next time */
    }
  };
  return {
    /** The tab goes to another site: `last`, the last place that came up here, is where Back leads. */
    leaves(last: string): void {
      leaving = true;
      put(last);
    },
    /** The frame is on its way to a place, or this page is shown again: what it says counts. */
    stays(): void {
      leaving = false;
    },
    /** A place said that it is up. Asked again after the wait: the tab may have begun to leave meanwhile. */
    async remember(where: string): Promise<void> {
      if (!(await mayShow(where)) || leaving) return;
      put(where);
    },
  };
}
