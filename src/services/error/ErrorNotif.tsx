import { message } from "antd";
import { API } from "../../const/urlApi";

const defaultMessage = "System: Oops! Something went wrong";

export default function ErrorNotif(
  status?: number,
  url?: string,
  messageText?: string
) {
  const notify = (text: string = defaultMessage) => {
    return message.error(text);
  };

  switch (status) {
    case 304:
      notify("System: Opps! Not Modified");
      break;

    case 400:
      notify(`System: ${messageText || "Oops! Bad Request"}`);
      break;

    case 401:
      notify("System: Opps! Unauthorized");
      if (!window.location.pathname.includes("login") && url !== API.LOGIN) {
        window.location.replace("/");
      }
      break;

    case 403:
      notify("System: Oops! You don't have permission access");
      break;

    case 503:
      notify("System: Oops! Service Unavailable. Please try again later");
      break;

    default:
      notify(defaultMessage);
  }
}
