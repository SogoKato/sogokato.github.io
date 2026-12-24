import { type Components } from "react-markdown";
import { baseUrl } from "../utils/const";

const isExternal = (href?: string): boolean => {
  if (!href || !URL.canParse(href, baseUrl)) return false;
  const url = new URL(href, baseUrl);
  return /^https?:$/.test(url.protocol) && url.host !== new URL(baseUrl).host;
};

/*
 * 記事の中のリンク。外部のページは新しいタブで開く
 */
const PostLink: Components["a"] = ({ node: _node, ...props }) =>
  isExternal(props.href) ? (
    <a target="_blank" rel="noopener" {...props} />
  ) : (
    <a {...props} />
  );

export default PostLink;
